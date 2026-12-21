import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import MonographEssay from './MonographEssay';
import ErrataSourcesView from './ErrataSourcesView';
import PortraitPlate from './PortraitPlate';
import MathFormula from './MathFormula';
import MediaAlbum, { type MediaItem } from './MediaAlbum';
import {
  ERAS,
  LINEAGES,
  LINEAGE_COLOR,
  formatYear,
  type AtlasEvent,
  type AtlasUI,
  type EventTextItem,
} from './constants';

const WorldMap = lazy(() => import('./WorldMap'));
const InteractiveLabs = lazy(() => import('./InteractiveLabs'));
type LabId = import('./InteractiveLabs').LabId;

const EVENT_TO_LAB: Record<string, { lab: LabId; label: string }> = {
  'ramon-llull-1308': { lab: 'llull', label: 'Spin Llull Volvelle (Plate I)' },
  'aristotle-prior-analytics': { lab: 'logic', label: 'Try Syllogism Checker (Plate III)' },
  'boole-1854': { lab: 'logic', label: 'Try Boolean Relay Gates (Plate III)' },
  'shannon-1937': { lab: 'logic', label: 'Try Switching Circuit Lab (Plate III)' },
  'turing-1936': { lab: 'turing', label: 'Run Turing Machine Simulator (Plate IV)' },
  'church-1936': { lab: 'turing', label: 'Explore Computability in Turing Lab (Plate IV)' },
  'mcculloch-pitts-1943': { lab: 'neuron', label: 'Compare 1943 vs. 1958 Neuron (Plate II)' },
  'rosenblatt-1958': { lab: 'neuron', label: 'Train 1958 Perceptron (Plate II)' },
  'minsky-papert-1969': { lab: 'backprop', label: 'Solve XOR with 2-Layer Backprop (Plate VI)' },
  'backprop-1986': { lab: 'backprop', label: 'Train Live Backprop MLP (Plate VI)' },
  'lecun-cnn-1989': { lab: 'cnn', label: 'Explore 2D Convolution Lab (Plate VII)' },
  'alexnet-2012': { lab: 'cnn', label: 'Explore CNN Feature Maps (Plate VII)' },
  'shannon-1948': { lab: 'entropy', label: 'Measure Shannon Entropy (Plate VIII)' },
  'bayes-1763': { lab: 'bayes', label: 'Run Bayes Belief Updater (Plate IX)' },
  'gpt3-2020': { lab: 'bayes', label: 'Try Softmax Temperature Sampler (Plate IX)' },
  'transformer-2017': { lab: 'attention', label: 'Inspect Self-Attention Weights (Plate X)' },
};

const VALID_LABS: LabId[] = [
  'llull', 'neuron', 'logic', 'turing', 'gradient', 'backprop', 'cnn', 'entropy', 'bayes', 'attention',
];

type TabId = 'overview' | 'essay' | 'atlas' | 'catalogue' | 'labs' | 'sources';

interface Props {
  locale: string;
  base: string;
  ui: AtlasUI;
  isTranslated: boolean;
  events: AtlasEvent[];
  eventsText: Record<string, EventTextItem>;
  media: Record<string, MediaItem[]>;
  translatedCount: number;
  totalCount: number;
}

const HISTORICAL_LAYERS = [
  {
    id: 'myth',
    roman: 'I',
    title: 'Myth & Imagined Agency',
    period: 'c. 8th–4th c. BCE',
    thesis: 'Humanity imagined manufactured beings endowed with mind (noos), modular functional organs, and self-acting labor millennia before electronics.',
    anchors: ['homer-iliad', 'liezi-yan-shi', 'aristotle-politics'],
  },
  {
    id: 'formal',
    roman: 'II',
    title: 'Formal Systems & Rules',
    period: 'c. 6th c. BCE – 1308 CE',
    thesis: 'Language, logic, calculation, and combinatorics were abstracted into explicit, repeatable rules decoupled from human intuition.',
    anchors: ['panini-ashtadhyayi', 'aristotle-prior-analytics', 'al-khwarizmi', 'ramon-llull-1308'],
  },
  {
    id: 'compute',
    roman: 'III',
    title: 'Computation, Probability & Neurons',
    period: '1637 – 1950 CE',
    thesis: 'Programmable machines, Boolean relays, universal computability, binary logical neurons, entropy, and Bayesian inference united into modern theory.',
    anchors: ['lovelace-1843', 'turing-1936', 'mcculloch-pitts-1943', 'shannon-1948'],
  },
  {
    id: 'discipline',
    roman: 'IV',
    title: 'Named Scientific Discipline',
    period: 'Aug 31, 1955 / Summer 1956',
    thesis: 'McCarthy, Minsky, Rochester, and Shannon coined “artificial intelligence” and launched a coordinated research agenda that survives to 2026.',
    anchors: ['dartmouth-1955', 'logic-theorist-1956', 'rosenblatt-1958', 'deepseek-r1-2025'],
  },
];

function LoadingPlate({ label }: { label: string }) {
  return (
    <div
      className="atlas-card flex h-72 flex-col items-center justify-center gap-2 p-8 text-center"
      style={{ color: 'var(--ink-muted)' }}
    >
      <div className="h-6 w-6 animate-spin rounded-full border-2" style={{ borderColor: 'var(--border)', borderTopColor: 'var(--accent)' }} />
      <span className="font-mono-archival text-xs uppercase tracking-[0.14em]">{label}</span>
    </div>
  );
}

export default function AtlasShell({
  locale,
  base,
  ui,
  isTranslated,
  events,
  eventsText,
  media,
  translatedCount,
  totalCount,
}: Props) {
  const getCover = (id: string) => {
    const list = media[id];
    if (!list || list.length === 0) return undefined;
    const src = list[0].src;
    return src.startsWith('http') ? src : `${base}${src}`;
  };
  const getAlbumCount = (id: string) => media[id]?.length ?? 0;
  const totalImages = useMemo(
    () => Object.values(media).reduce((acc, list) => acc + list.length, 0),
    [media]
  );
  const [tab, setTab] = useState<TabId>('overview');
  const [birthIdx, setBirthIdx] = useState(0);
  const [era, setEra] = useState('all');
  const [lineage, setLineage] = useState('all');
  const [query, setQuery] = useState('');
  const [onlyQuotes, setOnlyQuotes] = useState(false);
  const [onlyFormulas, setOnlyFormulas] = useState(false);
  const [readFilter, setReadFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeLab, setActiveLab] = useState<LabId>('turing');
  const [explored, setExplored] = useState<string[]>([]);
  const [copiedKind, setCopiedKind] = useState<'plain' | 'bibtex' | 'link' | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');

  // Load persisted reading progress
  useEffect(() => {
    try {
      const raw = localStorage.getItem('ai-atlas-explored');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setExplored(parsed);
      }
    } catch {}
  }, []);

  // Mark event as explored whenever opened
  useEffect(() => {
    if (!selectedId) return;
    setCopiedKind(null);
    setExplored((prev) => {
      if (prev.includes(selectedId)) return prev;
      const next = [...prev, selectedId];
      try {
        localStorage.setItem('ai-atlas-explored', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, [selectedId]);

  const sortedEvents = useMemo(
    () => [...events].sort((a, b) => a.yearStart - b.yearStart),
    [events]
  );

  // Sync URL hash on mount
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const params = new URLSearchParams(hash);
    const t = params.get('tab') as TabId | null;
    if (t && ['overview', 'essay', 'atlas', 'catalogue', 'labs', 'sources'].includes(t)) {
      setTab(t);
    }
    const ev = params.get('event');
    if (ev && events.some((e) => e.id === ev)) {
      setSelectedId(ev);
    }
    const lab = params.get('lab') as LabId | null;
    if (lab && VALID_LABS.includes(lab)) {
      setActiveLab(lab);
    }
  }, [events]);

  // Write hash when tab, lab, or selected event changes
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('tab', tab);
    if (tab === 'labs') params.set('lab', activeLab);
    if (selectedId) params.set('event', selectedId);
    const nextHash = `#${params.toString()}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash);
    }
  }, [tab, activeLab, selectedId]);

  // Keyboard shortcuts: Ctrl/Cmd+K, Escape, Arrow keys inside drawer
  useEffect(() => {
    const triggerBtn = document.getElementById('atlas-cmd-trigger');
    const openCmd = () => {
      setCmdQuery('');
      setCmdOpen(true);
    };
    triggerBtn?.addEventListener('click', openCmd);

    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdQuery('');
        setCmdOpen((o) => !o);
      } else if (e.key === 'Escape') {
        if (cmdOpen) setCmdOpen(false);
        else if (selectedId) setSelectedId(null);
      } else if (selectedId && !cmdOpen && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key.toLowerCase() === 'j' || e.key.toLowerCase() === 'k')) {
        const idx = sortedEvents.findIndex((x) => x.id === selectedId);
        if (idx === -1) return;
        const goNext = e.key === 'ArrowRight' || e.key.toLowerCase() === 'j';
        const goPrev = e.key === 'ArrowLeft' || e.key.toLowerCase() === 'k';
        if (goNext && idx < sortedEvents.length - 1) setSelectedId(sortedEvents[idx + 1].id);
        if (goPrev && idx > 0) setSelectedId(sortedEvents[idx - 1].id);
      } else if (!cmdOpen && e.key.toLowerCase() === 'r' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName || '')) {
        const pick = sortedEvents[Math.floor(Math.random() * sortedEvents.length)];
        if (pick) setSelectedId(pick.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      triggerBtn?.removeEventListener('click', openCmd);
      window.removeEventListener('keydown', onKey);
    };
  }, [cmdOpen, selectedId, sortedEvents]);

  // Lock background scroll when drawer or modal open
  useEffect(() => {
    if (selectedId || cmdOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [selectedId, cmdOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedEvents
      .filter((e) => (era === 'all' ? true : e.era === era))
      .filter((e) => (lineage === 'all' ? true : e.lineages.includes(lineage)))
      .filter((e) => (onlyQuotes ? Boolean(eventsText[e.id]?.quote) : true))
      .filter((e) => (onlyFormulas ? Boolean(e.formula) : true))
      .filter((e) =>
        readFilter === 'all'
          ? true
          : readFilter === 'read'
          ? explored.includes(e.id)
          : !explored.includes(e.id)
      )
      .filter((e) => {
        if (!q) return true;
        const t = eventsText[e.id];
        return (
          e.region.toLowerCase().includes(q) ||
          (e.figure || '').toLowerCase().includes(q) ||
          (e.citation || '').toLowerCase().includes(q) ||
          (t?.title || '').toLowerCase().includes(q) ||
          (t?.summary || '').toLowerCase().includes(q) ||
          (t?.displayDate || '').toLowerCase().includes(q)
        );
      });
  }, [sortedEvents, eventsText, era, lineage, onlyQuotes, onlyFormulas, readFilter, explored, query]);

  const cmdMatches = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return sortedEvents.slice(0, 10);
    return sortedEvents
      .filter((e) => {
        const t = eventsText[e.id];
        return (
          (t?.title || '').toLowerCase().includes(q) ||
          (e.figure || '').toLowerCase().includes(q) ||
          e.region.toLowerCase().includes(q) ||
          (t?.displayDate || '').toLowerCase().includes(q) ||
          (e.citation || '').toLowerCase().includes(q)
        );
      })
      .slice(0, 12);
  }, [sortedEvents, eventsText, cmdQuery]);

  const selIdx = selectedId ? sortedEvents.findIndex((e) => e.id === selectedId) : -1;
  const selEv = selIdx >= 0 ? sortedEvents[selIdx] : null;
  const selText = selEv ? eventsText[selEv.id] : null;

  const tabs: Array<{ id: TabId; label: string; badge?: string }> = [
    { id: 'overview', label: ui.tabOverview },
    { id: 'essay', label: ui.tabEssay },
    { id: 'atlas', label: ui.tabAtlas },
    { id: 'catalogue', label: ui.tabCatalogue, badge: String(events.length) },
    { id: 'labs', label: ui.tabLabs, badge: '10' },
    { id: 'sources', label: ui.tabSources },
  ];

  const jumpToCatalogue = (opts: { era?: string; lineage?: string }) => {
    setEra(opts.era ?? 'all');
    setLineage(opts.lineage ?? 'all');
    setTab('catalogue');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRandom = () => {
    const unread = sortedEvents.filter((e) => !explored.includes(e.id));
    const pool = unread.length > 0 ? unread : sortedEvents;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) setSelectedId(pick.id);
  };

  const openLab = (lab: LabId) => {
    setSelectedId(null);
    setActiveLab(lab);
    setTab('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyText = (kind: 'plain' | 'bibtex' | 'link', text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKind(kind);
      setTimeout(() => setCopiedKind((k) => (k === kind ? null : k)), 1800);
    }).catch(() => {});
  };

  const hasActiveFilter = era !== 'all' || lineage !== 'all' || onlyQuotes || onlyFormulas || readFilter !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setEra('all');
    setLineage('all');
    setOnlyQuotes(false);
    setOnlyFormulas(false);
    setReadFilter('all');
    setQuery('');
  };

  const exploredPct = Math.round((explored.length / Math.max(1, events.length)) * 100);
  const activeBirth = HISTORICAL_LAYERS[birthIdx];

  return (
    <div className="space-y-8">
      {/* Compact Editorial Hero */}
      <header className="border-b-2 pb-7 text-center" style={{ borderColor: 'var(--border-strong)' }}>
        <p className="font-mono-archival text-[11px] uppercase tracking-[0.26em]" style={{ color: 'var(--accent)' }}>
          {ui.heroBadge}
        </p>
        <h1 className="font-editorial mx-auto mt-3 max-w-4xl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]" style={{ color: 'var(--ink)' }}>
          {ui.heroTitle}
        </h1>
        <p className="font-editorial mx-auto mt-3 max-w-2xl text-base italic sm:text-lg" style={{ color: 'var(--ink-muted)' }}>
          {ui.heroSubtitle}
        </p>

        {/* Key Stats Strip */}
        <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono-archival text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
          <span><strong style={{ color: 'var(--ink)' }}>{events.length}</strong> Milestones</span>
          <span><strong style={{ color: 'var(--ink)' }}>{totalImages}</strong> Archival Images</span>
          <span><strong style={{ color: 'var(--ink)' }}>{LINEAGES.length}</strong> Lineages</span>
          <span><strong style={{ color: 'var(--ink)' }}>10</strong> Interactive Labs</span>
          <span><strong style={{ color: 'var(--ink)' }}>5</strong> Themes</span>
          <span>
            <strong style={{ color: isTranslated ? 'var(--accent-3)' : 'var(--accent)' }}>
              {locale.toUpperCase()}
            </strong>{' '}
            {translatedCount}/{totalCount} {ui.localizedSuffix}
          </span>
        </div>

        {/* Reading Progress & Surprise Discovery Bar */}
        <div className="mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-center gap-3">
          <div className="flex min-w-[200px] flex-1 items-center gap-2.5 text-start">
            <span className="font-mono-archival shrink-0 text-[10px] uppercase tracking-[0.12em]" style={{ color: 'var(--ink-muted)' }}>
              Explored {explored.length}/{events.length}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border)' }}>
              <div className="h-full transition-all" style={{ width: `${exploredPct}%`, backgroundColor: 'var(--accent-3)' }} />
            </div>
            <span className="font-mono-archival text-[10px]" style={{ color: 'var(--accent-3)' }}>{exploredPct}%</span>
          </div>
          <button
            type="button"
            onClick={openRandom}
            className="atlas-btn px-3 py-1 font-mono-archival text-[10px] font-semibold uppercase tracking-[0.12em]"
            style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
            title="Shortcut: press R"
          >
            Surprise Me (R)
          </button>
        </div>
      </header>

      {/* Partial Translation Notice */}
      {!isTranslated && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-s-4 px-4 py-3 text-xs"
          style={{
            backgroundColor: 'var(--warn-bg)',
            borderColor: 'var(--warn-border)',
            color: 'var(--warn-ink)',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          <span>{ui.translationNotice}</span>
          <span className="font-mono-archival font-semibold">{translatedCount}/{totalCount}</span>
        </div>
      )}

      {/* Primary Interactive View Switcher */}
      <nav
        role="tablist"
        aria-label="Atlas sections"
        className="flex items-center gap-1.5 overflow-x-auto border-b pb-2 no-scrollbar"
        style={{ borderColor: 'var(--border)' }}
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className="flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition"
              style={{
                borderColor: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--ink-muted)',
                backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
              }}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span
                  className="font-mono-archival px-1.5 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--surface-alt)',
                    color: active ? 'var(--accent-ink)' : 'var(--ink-muted)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* ================================================================
          VIEW 1: EXHIBITION OVERVIEW
         ================================================================ */}
      {tab === 'overview' && (
        <div className="space-y-10">
          {/* Interactive Four Historical Layers Exhibition */}
          <section className="atlas-card overflow-hidden">
            <div className="grid lg:grid-cols-[310px_1fr]">
              <div className="border-b p-5 lg:border-b-0 lg:border-e" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)' }}>
                <div className="mb-3 font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                  Exhibition Thesis &middot; Four Historical Layers
                </div>
                <div className="space-y-2">
                  {HISTORICAL_LAYERS.map((b, i) => {
                    const active = i === birthIdx;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBirthIdx(i)}
                        className="atlas-btn flex w-full items-start gap-3 p-3 text-start"
                        style={
                          active
                            ? { borderColor: 'var(--accent)', backgroundColor: 'var(--surface)' }
                            : { borderColor: 'transparent', backgroundColor: 'transparent' }
                        }
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center font-editorial text-sm font-semibold"
                          style={{
                            backgroundColor: active ? 'var(--accent)' : 'var(--border)',
                            color: active ? 'var(--accent-ink)' : 'var(--ink)',
                            borderRadius: 'var(--radius-sm)',
                          }}
                        >
                          {b.roman}
                        </span>
                        <span>
                          <span className="block text-xs font-semibold" style={{ color: 'var(--ink)' }}>{b.title}</span>
                          <span className="citation-ltr font-mono-archival text-[10px]" style={{ color: 'var(--ink-muted)' }}>{b.period}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
                <div>
                  <span className="citation-ltr font-mono-archival text-[11px] uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
                    Layer {activeBirth.roman} &middot; {activeBirth.period}
                  </span>
                  <h2 className="font-editorial mt-2 text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                    {activeBirth.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
                    {activeBirth.thesis}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {activeBirth.anchors.map((id) => {
                    const ev = events.find((e) => e.id === id);
                    const t = eventsText[id];
                    if (!ev || !t) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setSelectedId(id)}
                        className="atlas-card-interactive flex cursor-pointer items-center gap-3 p-3 text-start"
                      >
                        <PortraitPlate
                          initials={ev.initials || 'AI'}
                          figure={ev.figure || t.title}
                          yearStart={ev.yearStart}
                          lineage={ev.lineages[0]}
                          size="sm"
                          imageUrl={getCover(ev.id)}
                          albumCount={getAlbumCount(ev.id)}
                        />
                        <div className="min-w-0">
                          <div className="citation-ltr font-mono-archival text-[10px]" style={{ color: 'var(--accent)' }}>
                            {t.displayDate}
                          </div>
                          <div className="font-editorial truncate text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                            {t.title}
                          </div>
                          <div className="truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>{ev.region}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 7 Intellectual Lineages Grid */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                  Explore by Thread
                </p>
                <h2 className="font-editorial text-2xl font-semibold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                  Seven Converging Intellectual Lineages
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTab('atlas')}
                className="atlas-btn px-3 py-1.5 text-xs font-medium"
                style={{ color: 'var(--accent-2)', borderColor: 'var(--accent-2)' }}
              >
                Trace on World Map &rarr;
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {LINEAGES.map((l) => {
                const count = events.filter((e) => e.lineages.includes(l.id)).length;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => jumpToCatalogue({ lineage: l.id })}
                    className="atlas-card-interactive flex cursor-pointer flex-col items-start gap-2 p-4 text-start"
                    style={{ borderTop: `3px solid ${l.color}` }}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>{l.label}</span>
                      <span className="font-mono-archival text-xs font-semibold" style={{ color: l.color }}>{count}</span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>{l.desc}</p>
                  </button>
                );
              })}

              {/* Quick CTA Card to Interactive Labs */}
              <button
                type="button"
                onClick={() => setTab('labs')}
                className="atlas-card-interactive flex cursor-pointer flex-col items-start justify-between gap-2 p-4 text-start"
                style={{ backgroundColor: 'var(--surface-alt)', borderTop: '3px solid var(--accent)' }}
              >
                <div>
                  <span className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
                    Hands-On Studio
                  </span>
                  <div className="font-editorial mt-1 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                    Open 10 Interactive Labs
                  </div>
                </div>
                <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                  Turing Machine, Backprop XOR, CNN, Bayes, Attention &rarr;
                </span>
              </button>
            </div>
          </section>

          {/* Era Journey Strip */}
          <section className="space-y-4">
            <p className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              Walk Through Time
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ERAS.filter((e) => e.id !== 'all').map((er) => {
                const count = events.filter((ev) => ev.era === er.id).length;
                return (
                  <button
                    key={er.id}
                    type="button"
                    onClick={() => jumpToCatalogue({ era: er.id })}
                    className="atlas-card-interactive flex cursor-pointer flex-col items-start p-4 text-start"
                  >
                    <span className="citation-ltr font-mono-archival text-[10px]" style={{ color: 'var(--accent)' }}>
                      {er.range}
                    </span>
                    <span className="font-editorial mt-1 text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                      {er.label}
                    </span>
                    <span className="mt-2 font-mono-archival text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {count} catalogued entries &rarr;
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================
          VIEW 2: MONOGRAPH ESSAY
         ================================================================ */}
      {tab === 'essay' && <MonographEssay onOpenEvent={setSelectedId} />}

      {/* ================================================================
          VIEW 3: TIMELINE & CLUSTERED WORLD MAP
         ================================================================ */}
      {tab === 'atlas' && (
        <div className="space-y-8">
          <Suspense fallback={<LoadingPlate label="Loading Cartographic Atlas..." />}>
            <WorldMap events={events} eventsText={eventsText} onSelect={setSelectedId} />
          </Suspense>

          {/* Horizontal Scrollable Visual Timeline */}
          <section className="atlas-card p-5 sm:p-6">
            <div className="mb-4 flex items-baseline justify-between border-b pb-3" style={{ borderColor: 'var(--border)' }}>
              <div>
                <span className="font-mono-archival text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                  Chronological Ribbon &middot; Horizontal Scroll
                </span>
                <h3 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                  Every Milestone ({sortedEvents.length})
                </h3>
              </div>
              <span className="font-mono-archival text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                750 BCE &rarr; 2026 CE
              </span>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-4 thin-scroll">
              {sortedEvents.map((ev) => {
                const t = eventsText[ev.id];
                const color = LINEAGE_COLOR[ev.lineages[0]] || 'var(--accent)';
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedId(ev.id)}
                    className="atlas-card-interactive flex w-56 shrink-0 cursor-pointer flex-col items-start gap-2.5 p-3.5 text-start"
                    style={{ borderTop: `3px solid ${color}` }}
                  >
                    <div className="flex w-full items-center gap-2.5">
                      <PortraitPlate
                        initials={ev.initials || 'AI'}
                        figure={ev.figure || t?.title || ev.id}
                        yearStart={ev.yearStart}
                        lineage={ev.lineages[0]}
                        size="sm"
                        imageUrl={getCover(ev.id)}
                        albumCount={getAlbumCount(ev.id)}
                      />
                      <div className="min-w-0">
                        <span className="citation-ltr font-mono-archival block text-[10px] font-semibold" style={{ color }}>
                          {formatYear(ev.yearStart)}
                        </span>
                        <span className="block truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          {ev.region}
                        </span>
                      </div>
                    </div>
                    <div className="font-editorial line-clamp-2 text-sm font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                      {t?.title || ev.id}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================================================================
          VIEW 4: COMPLETE ENCYCLOPAEDIA / CATALOGUE
         ================================================================ */}
      {tab === 'catalogue' && (
        <section className="space-y-6">
          <div className="atlas-card space-y-4 p-4 sm:p-5">
            <div className="flex flex-wrap gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="atlas-input min-w-[220px] flex-1 px-4 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => setOnlyQuotes((v) => !v)}
                className="atlas-btn px-3 py-2 text-xs font-medium"
                style={onlyQuotes ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' } : undefined}
              >
                Primary Quotes
              </button>
              <button
                type="button"
                onClick={() => setOnlyFormulas((v) => !v)}
                className="atlas-btn px-3 py-2 text-xs font-medium"
                style={onlyFormulas ? { borderColor: 'var(--accent-2)', backgroundColor: 'var(--accent-2-soft)', color: 'var(--accent-2)' } : undefined}
              >
                Equations
              </button>
              <button
                type="button"
                onClick={() => setReadFilter((v) => (v === 'all' ? 'unread' : v === 'unread' ? 'read' : 'all'))}
                className="atlas-btn px-3 py-2 text-xs font-medium"
                style={readFilter !== 'all' ? { borderColor: 'var(--accent-3)', backgroundColor: 'var(--accent-3-soft)', color: 'var(--accent-3)' } : undefined}
              >
                {readFilter === 'all' ? 'Read: All' : readFilter === 'unread' ? 'Unread Only' : 'Explored Only'}
              </button>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="atlas-btn px-3 py-2 text-xs font-medium"
                  style={{ color: 'var(--accent)' }}
                >
                  Reset
                </button>
              )}
              <div className="flex">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className="atlas-btn px-3 py-2 text-xs font-medium"
                  style={viewMode === 'grid' ? { backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border-strong)' } : undefined}
                >
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className="atlas-btn ms-1 px-3 py-2 text-xs font-medium"
                  style={viewMode === 'list' ? { backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border-strong)' } : undefined}
                >
                  List
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ERAS.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEra(e.id)}
                  className="atlas-btn px-2.5 py-1 text-[11px] font-medium"
                  style={
                    era === e.id
                      ? { backgroundColor: 'var(--ink)', color: 'var(--bg)', borderColor: 'var(--ink)' }
                      : undefined
                  }
                >
                  {e.id === 'all' ? `${ui.allEras} (${events.length})` : e.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLineage('all')}
                className="atlas-btn px-2.5 py-0.5 text-[11px]"
                style={lineage === 'all' ? { borderColor: 'var(--accent)', color: 'var(--accent)', fontWeight: 600 } : undefined}
              >
                {ui.allLineages}
              </button>
              {LINEAGES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLineage(l.id)}
                  className="atlas-btn flex items-center gap-1.5 px-2.5 py-0.5 text-[11px]"
                  style={lineage === l.id ? { borderColor: l.color, backgroundColor: 'var(--surface-alt)', fontWeight: 600 } : undefined}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.color }} />
                  {l.label}
                </button>
              ))}
              <span className="ms-auto font-mono-archival text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Showing {filtered.length} / {events.length}
              </span>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((ev) => {
                const t = eventsText[ev.id];
                if (!t) return null;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedId(ev.id)}
                    className="atlas-card-interactive group flex h-full cursor-pointer flex-col overflow-hidden text-start"
                  >
                    {/* Rich Cover Image Banner for each Catalogue Card */}
                    {getCover(ev.id) ? (
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-alt)' }}>
                        <img
                          src={getCover(ev.id)}
                          alt={ev.figure || t.title}
                          className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span
                          className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                          style={{ backgroundColor: LINEAGE_COLOR[ev.lineages[0]] || 'var(--accent)' }}
                        />
                        {getAlbumCount(ev.id) > 1 && (
                          <span
                            className="font-mono-archival absolute bottom-2 end-2 border px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm"
                            style={{
                              backgroundColor: 'color-mix(in srgb, var(--surface) 88%, transparent)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--ink)',
                              borderRadius: 'var(--radius-sm)',
                            }}
                          >
                            Album &middot; {getAlbumCount(ev.id)}
                          </span>
                        )}
                        <span
                          className="citation-ltr font-mono-archival absolute bottom-2 start-2 border px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm"
                          style={{
                            backgroundColor: 'color-mix(in srgb, var(--surface) 88%, transparent)',
                            borderColor: 'var(--border)',
                            color: 'var(--accent)',
                            borderRadius: 'var(--radius-sm)',
                          }}
                        >
                          {t.displayDate}
                        </span>
                      </div>
                    ) : (
                      <div className="flex w-full items-start gap-3 px-4 pt-4">
                        <PortraitPlate
                          initials={ev.initials || 'AI'}
                          figure={ev.figure || t.title}
                          yearStart={ev.yearStart}
                          lineage={ev.lineages[0]}
                          size="md"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="citation-ltr font-mono-archival text-[11px] font-semibold" style={{ color: 'var(--accent)' }}>
                            {t.displayDate}
                          </div>
                          <div className="truncate text-[11px]" style={{ color: 'var(--ink-muted)' }}>{ev.region}</div>
                        </div>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <div className="flex items-center justify-between gap-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        <span className="truncate">{ev.region}</span>
                        <span className="flex shrink-0 items-center gap-1">
                          {ev.lineages.slice(0, 2).map((lid) => (
                            <span
                              key={lid}
                              className="h-1.5 w-3.5 rounded-full"
                              style={{ backgroundColor: LINEAGE_COLOR[lid] || 'var(--accent)' }}
                              title={lid}
                            />
                          ))}
                          {ev.formula && (
                            <span className="font-mono-archival text-[9px] uppercase" style={{ color: 'var(--accent-2)' }}>f(x)</span>
                          )}
                        </span>
                      </div>
                      <h3 className="font-editorial text-lg font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                        {t.title}
                        {t.isFallback && locale !== 'en' && (
                          <span className="ms-1.5 border px-1 py-0.5 font-mono-archival text-[9px] uppercase" style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}>
                            {ui.fallbackBadge}
                          </span>
                        )}
                      </h3>
                      <p className="line-clamp-3 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {t.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="atlas-card divide-y overflow-hidden" style={{ borderColor: 'var(--border)' }}>
              {filtered.map((ev, idx) => {
                const t = eventsText[ev.id];
                if (!t) return null;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setSelectedId(ev.id)}
                    className="grid w-full cursor-pointer items-start gap-4 p-5 text-start transition hover:bg-[var(--surface-alt)] sm:grid-cols-[72px_130px_1fr]"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <PortraitPlate
                      initials={ev.initials || 'AI'}
                      figure={ev.figure || t.title}
                      yearStart={ev.yearStart}
                      lineage={ev.lineages[0]}
                      size="sm"
                      imageUrl={getCover(ev.id)}
                      albumCount={getAlbumCount(ev.id)}
                    />
                    <div>
                      <div className="font-mono-archival text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                        NO. {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div className="citation-ltr font-mono-archival text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        {t.displayDate}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>{ev.region}</div>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-editorial text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                        {t.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{t.summary}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* ================================================================
          VIEW 5: 10 INTERACTIVE LABS
         ================================================================ */}
      {tab === 'labs' && (
        <Suspense fallback={<LoadingPlate label="Loading Interactive Labs..." />}>
          <InteractiveLabs initialLab={activeLab} onLabChange={setActiveLab} />
        </Suspense>
      )}

      {/* ================================================================
          VIEW 6: ERRATA, ATTRIBUTION & BIBLIOGRAPHY
         ================================================================ */}
      {tab === 'sources' && (
        <ErrataSourcesView events={events} eventsText={eventsText} onSelect={setSelectedId} />
      )}

      {/* ================================================================
          COMMAND PALETTE (Ctrl+K / Cmd+K)
         ================================================================ */}
      {cmdOpen && (
        <div
          className="drawer-backdrop fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-20"
          onClick={() => setCmdOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            className="atlas-card w-full max-w-xl overflow-hidden shadow-2xl"
            style={{ backgroundColor: 'var(--surface-elevated)', borderColor: 'var(--border-strong)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
              <input
                type="search"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to any thinker, year, treatise, or DOI..."
                className="w-full bg-transparent text-sm focus:outline-none"
                style={{ color: 'var(--ink)' }}
              />
              <button type="button" onClick={() => setCmdOpen(false)} className="atlas-btn px-2 py-0.5 font-mono-archival text-[10px]">
                ESC
              </button>
            </div>
            <div className="max-h-96 divide-y overflow-y-auto thin-scroll" style={{ borderColor: 'var(--border)' }}>
              {cmdMatches.length === 0 ? (
                <div className="p-6 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>No matching milestones.</div>
              ) : (
                cmdMatches.map((ev) => {
                  const t = eventsText[ev.id];
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(ev.id);
                        setCmdOpen(false);
                      }}
                      className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-start transition hover:bg-[var(--surface-alt)]"
                    >
                      <PortraitPlate initials={ev.initials || 'AI'} figure={ev.figure || ev.id} yearStart={ev.yearStart} lineage={ev.lineages[0]} size="sm" imageUrl={getCover(ev.id)} />
                      <div className="min-w-0 flex-1">
                        <div className="font-editorial truncate text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                          {t?.title || ev.id}
                        </div>
                        <div className="citation-ltr font-mono-archival text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                          {t?.displayDate} &middot; {ev.region}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          ARCHIVAL READING SHEET DOSSIER DRAWER
         ================================================================ */}
      {selEv && selText && (
        <div
          className="drawer-backdrop fixed inset-0 z-50 flex justify-end bg-black/55"
          onClick={() => setSelectedId(null)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={selText.title}
            className="drawer-panel flex h-full w-full max-w-2xl flex-col overflow-y-auto border-s-2 p-6 sm:p-8"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border-strong)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border)' }}>
              <div className="flex min-w-0 flex-1 items-start gap-4">
                {getAlbumCount(selEv.id) === 0 && (
                  <PortraitPlate
                    initials={selEv.initials || 'AI'}
                    figure={selEv.figure || selText.title}
                    yearStart={selEv.yearStart}
                    lineage={selEv.lineages[0]}
                    size="lg"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="citation-ltr font-mono-archival text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
                    {selText.displayDate} &middot; {selEv.region}
                  </div>
                  <h2 className="font-editorial mt-1.5 text-2xl font-semibold leading-tight sm:text-3xl" style={{ color: 'var(--ink)' }}>
                    {selText.title}
                  </h2>
                  {selEv.figure && (
                    <div className="mt-1 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      {selEv.figure}
                      {selEv.lifespan && (
                        <span className="citation-ltr ms-1.5 font-mono-archival text-[11px] opacity-80">
                          ({selEv.lifespan})
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="atlas-btn shrink-0 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.1em]"
              >
                {ui.closeLabel}
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 py-6">
              {/* Interactive Photo & Achievement Album */}
              {media[selEv.id] && media[selEv.id].length > 0 && (
                <MediaAlbum items={media[selEv.id]} base={base} title={selText.title} />
              )}
              <div className="flex flex-wrap gap-1.5">
                {selEv.lineages.map((lid) => {
                  const meta = LINEAGES.find((l) => l.id === lid);
                  return (
                    <span
                      key={lid}
                      className="flex items-center gap-1.5 border px-2 py-0.5 font-mono-archival text-[10px] uppercase"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-sm)', color: 'var(--ink-secondary)' }}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: meta?.color || 'var(--accent)' }} />
                      {meta?.label || lid}
                    </span>
                  );
                })}
              </div>

              <p className="text-[15.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {selText.summary}
              </p>

              {selEv.formula && (
                <div className="atlas-card p-4" style={{ backgroundColor: 'var(--surface-alt)' }}>
                  <div className="mb-1 font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    Key Mathematical Formulation
                  </div>
                  <MathFormula display tex={selEv.formula} />
                </div>
              )}

              {selText.quote && (
                <blockquote
                  className="citation-ltr border-s-4 px-5 py-3.5 font-editorial italic"
                  style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
                >
                  &ldquo;{selText.quote}&rdquo;
                </blockquote>
              )}

              <div className="atlas-card p-4 text-sm" style={{ borderColor: 'var(--border)' }}>
                <strong style={{ color: 'var(--accent-3)' }}>{ui.whyItMatters}:</strong>{' '}
                <span style={{ color: 'var(--ink-secondary)' }}>{selText.whyItMatters}</span>
              </div>

              {selText.misconceptionCheck && (
                <div
                  className="border-s-4 p-4 text-sm"
                  style={{
                    backgroundColor: 'var(--warn-bg)',
                    borderColor: 'var(--warn-border)',
                    color: 'var(--warn-ink)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                >
                  <strong>{ui.misconceptionCheck}:</strong> {selText.misconceptionCheck}
                </div>
              )}

              {selEv.citation && (
                <div className="citation-ltr font-mono-archival text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  Citation: {selEv.citation}
                </div>
              )}

              {/* Companion Interactive Lab CTA */}
              {EVENT_TO_LAB[selEv.id] && (
                <button
                  type="button"
                  onClick={() => openLab(EVENT_TO_LAB[selEv.id].lab)}
                  className="atlas-btn flex w-full items-center justify-between px-4 py-2.5 text-xs font-semibold"
                  style={{ borderColor: 'var(--accent-2)', backgroundColor: 'var(--accent-2-soft)', color: 'var(--accent-2)' }}
                >
                  <span>Hands-On Companion Lab: {EVENT_TO_LAB[selEv.id].label}</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              )}

              {/* Secondary Primary-Source PDFs & Archives (previously unrendered!) */}
              {selEv.secondaryLinks && selEv.secondaryLinks.length > 0 && (
                <div className="atlas-card space-y-2 p-4" style={{ backgroundColor: 'var(--surface-alt)' }}>
                  <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                    Additional Primary &amp; Archival Links
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {selEv.secondaryLinks.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="citation-ltr inline-flex items-center gap-1.5 text-xs font-medium underline"
                        style={{ color: 'var(--accent-2)' }}
                      >
                        {lnk.label} <span aria-hidden="true">&nearr;</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Copy Citation / BibTeX / Share Link Utilities */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copyText('plain', `${selEv.figure || selText.title} (${selText.displayDate}). ${selEv.citation || selText.title}. ${selEv.primarySourceUrl}`)}
                  className="atlas-btn px-2.5 py-1 font-mono-archival text-[10px]"
                >
                  {copiedKind === 'plain' ? '✓ Citation Copied' : 'Copy Citation'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const key = selEv.id.replace(/[^a-z0-9]/gi, '_');
                    const bib = `@misc{${key},\n  author = {${selEv.figure || 'Unknown'}},\n  title = {${selText.title}},\n  year = {${Math.abs(selEv.yearStart)}},\n  note = {${selEv.citation || selText.displayDate}},\n  url = {${selEv.primarySourceUrl}}\n}`;
                    copyText('bibtex', bib);
                  }}
                  className="atlas-btn px-2.5 py-1 font-mono-archival text-[10px]"
                >
                  {copiedKind === 'bibtex' ? '✓ BibTeX Copied' : 'Copy BibTeX'}
                </button>
                <button
                  type="button"
                  onClick={() => copyText('link', `${window.location.origin}${window.location.pathname}#tab=${tab}&event=${selEv.id}`)}
                  className="atlas-btn px-2.5 py-1 font-mono-archival text-[10px]"
                >
                  {copiedKind === 'link' ? '✓ Link Copied' : 'Copy Share Link'}
                </button>
              </div>
            </div>

            {/* Footer Actions & Prev/Next */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              <a
                href={selEv.primarySourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atlas-btn-primary citation-ltr inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] no-underline"
              >
                {ui.primarySource} <span className="icon-directional">&rarr;</span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={selIdx <= 0}
                  onClick={() => selIdx > 0 && setSelectedId(sortedEvents[selIdx - 1].id)}
                  className="atlas-btn px-3 py-1.5 text-xs disabled:opacity-40"
                >
                  &larr; {ui.prevLabel}
                </button>
                <span className="font-mono-archival text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {selIdx + 1}/{sortedEvents.length}
                </span>
                <button
                  type="button"
                  disabled={selIdx >= sortedEvents.length - 1}
                  onClick={() => selIdx < sortedEvents.length - 1 && setSelectedId(sortedEvents[selIdx + 1].id)}
                  className="atlas-btn px-3 py-1.5 text-xs disabled:opacity-40"
                >
                  {ui.nextLabel} &rarr;
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
