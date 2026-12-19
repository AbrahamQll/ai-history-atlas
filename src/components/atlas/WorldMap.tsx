import { useEffect, useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3';
import { feature } from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';
import { LINEAGES, LINEAGE_COLOR, formatYear, type AtlasEvent, type EventTextItem } from './constants';

interface Props {
  events: AtlasEvent[];
  eventsText: Record<string, EventTextItem>;
  onSelect: (id: string) => void;
}

const STOP_YEARS = [
  -750, -450, -350, -100, 150, 500, 820, 850, 1206, 1308,
  1637, 1666, 1763, 1804, 1843, 1879, 1936, 1943, 1950, 1955,
  1966, 1980, 1986, 1997, 2012, 2017, 2022, 2025, 2026,
];

interface Cluster {
  key: string;
  x: number;
  y: number;
  region: string;
  items: AtlasEvent[];
  primaryColor: string;
}

export default function WorldMap({ events, eventsText, onSelect }: Props) {
  const [maxYear, setMaxYear] = useState(2026);
  const [playing, setPlaying] = useState(false);
  const [activeLineage, setActiveLineage] = useState<string>('all');
  const [arcMode, setArcMode] = useState<'lineage' | 'chronological' | 'none'>('lineage');
  const [openClusterKey, setOpenClusterKey] = useState<string | null>(null);

  // Clean playback loop without side-effects inside state updater
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const nextIdx = STOP_YEARS.findIndex((y) => y > maxYear);
      if (nextIdx === -1) {
        setPlaying(false);
        setMaxYear(2026);
      } else {
        setMaxYear(STOP_YEARS[nextIdx]);
      }
    }, 780);
    return () => clearInterval(timer);
  }, [playing, maxYear]);

  const width = 960;
  const height = 490;

  const { countryPaths, projection } = useMemo(() => {
    const topo = worldData as unknown as {
      objects: { countries: Parameters<typeof feature>[1] };
    };
    const geo = feature(
      worldData as unknown as Parameters<typeof feature>[0],
      topo.objects.countries
    ) as unknown as {
      features: Array<{ id?: string | number; geometry: Parameters<ReturnType<typeof geoPath>>[0] }>;
    };
    const proj = geoNaturalEarth1().scale(174).translate([width / 2, height / 2 + 20]);
    const pathGen = geoPath(proj);
    const paths = geo.features.map((f, i) => ({
      key: String(f.id ?? i),
      d: pathGen(f.geometry) || '',
    }));
    return { countryPaths: paths, projection: proj };
  }, []);

  const visible = useMemo(() => {
    return events
      .filter((e) => e.yearStart <= maxYear)
      .filter((e) => (activeLineage === 'all' ? true : e.lineages.includes(activeLineage)))
      .sort((a, b) => a.yearStart - b.yearStart);
  }, [events, maxYear, activeLineage]);

  // Cluster overlapping coordinates so every co-located milestone is clickable!
  const clusters = useMemo<Cluster[]>(() => {
    const buckets = new Map<string, AtlasEvent[]>();
    for (const ev of visible) {
      const key = `${ev.coords[0].toFixed(2)},${ev.coords[1].toFixed(2)}`;
      const list = buckets.get(key) || [];
      list.push(ev);
      buckets.set(key, list);
    }
    const result: Cluster[] = [];
    for (const [key, items] of buckets.entries()) {
      const sample = items[0];
      const pt = projection([sample.coords[1], sample.coords[0]]);
      if (!pt) continue;
      const color =
        activeLineage !== 'all'
          ? LINEAGE_COLOR[activeLineage] || 'var(--accent)'
          : LINEAGE_COLOR[items[items.length - 1].lineages[0]] || 'var(--accent)';
      result.push({
        key,
        x: pt[0],
        y: pt[1],
        region: sample.region,
        items,
        primaryColor: color,
      });
    }
    return result;
  }, [visible, projection, activeLineage]);

  const arcs = useMemo(() => {
    if (arcMode === 'none') return [];
    const lines: Array<{ key: string; d: string; color: string }> = [];

    if (arcMode === 'chronological') {
      for (let i = 1; i < visible.length; i++) {
        const prev = visible[i - 1];
        const curr = visible[i];
        const p1 = projection([prev.coords[1], prev.coords[0]]);
        const p2 = projection([curr.coords[1], curr.coords[0]]);
        if (!p1 || !p2 || Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) < 4) continue;
        const mx = (p1[0] + p2[0]) / 2;
        const my = Math.min(p1[1], p2[1]) - Math.min(55, Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 0.2);
        lines.push({
          key: `${prev.id}-${curr.id}`,
          d: `M ${p1[0]} ${p1[1]} Q ${mx} ${my} ${p2[0]} ${p2[1]}`,
          color: 'var(--accent)',
        });
      }
      return lines;
    }

    // Lineage transmission arcs: connect milestones sharing the same lineage
    const targetLineages =
      activeLineage === 'all' ? ['formal-logic', 'computation', 'neural'] : [activeLineage];
    for (const lid of targetLineages) {
      const group = visible.filter((e) => e.lineages[0] === lid || (activeLineage === lid && e.lineages.includes(lid)));
      for (let i = 1; i < group.length; i++) {
        const prev = group[i - 1];
        const curr = group[i];
        const p1 = projection([prev.coords[1], prev.coords[0]]);
        const p2 = projection([curr.coords[1], curr.coords[0]]);
        if (!p1 || !p2 || Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) < 5) continue;
        const dist = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const mx = (p1[0] + p2[0]) / 2;
        const my = Math.min(p1[1], p2[1]) - Math.min(58, dist * 0.22);
        lines.push({
          key: `${lid}-${prev.id}-${curr.id}`,
          d: `M ${p1[0]} ${p1[1]} Q ${mx} ${my} ${p2[0]} ${p2[1]}`,
          color: LINEAGE_COLOR[lid] || 'var(--accent)',
        });
      }
    }
    return lines;
  }, [arcMode, visible, activeLineage, projection]);

  const openCluster = clusters.find((c) => c.key === openClusterKey) || null;

  return (
    <figure className="atlas-card p-5 sm:p-6">
      <div
        className="mb-4 flex flex-wrap items-start justify-between gap-4 border-b pb-4"
        style={{ borderColor: 'var(--border)' }}
      >
        <div>
          <span
            className="font-mono-archival text-[10px] uppercase tracking-[0.22em]"
            style={{ color: 'var(--accent)' }}
          >
            Cartography of Ideas &middot; Clustered Markers
          </span>
          <h3 className="font-editorial mt-1 text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            Global Diffusion ({visible.length} of {events.length} milestones)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (!playing && maxYear >= 2026) setMaxYear(-750);
              setPlaying((p) => !p);
            }}
            className="atlas-btn-primary px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.1em]"
          >
            {playing ? 'Pause' : 'Play History'}
          </button>
          <span
            className="citation-ltr font-mono-archival px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--surface-alt)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--ink)',
            }}
          >
            {formatYear(maxYear)}
          </span>
        </div>
      </div>

      {/* Timeline Scrubber */}
      <div className="mb-4 space-y-2">
        <input
          type="range"
          min={-750}
          max={2026}
          value={maxYear}
          onChange={(e) => {
            setPlaying(false);
            setMaxYear(Number(e.target.value));
          }}
          aria-label="Filter milestones up to year"
          className="atlas-range w-full"
        />
        <div
          className="flex justify-between font-mono-archival text-[10px]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span>750 BCE</span>
          <span>500 CE</span>
          <span>1308</span>
          <span>1843</span>
          <span>1950</span>
          <span>2012</span>
          <span>2026</span>
        </div>
      </div>

      {/* Controls: Lineage & Arc Mode */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setActiveLineage('all');
              setOpenClusterKey(null);
            }}
            className="atlas-btn px-2.5 py-1 text-[11px] font-medium"
            style={
              activeLineage === 'all'
                ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
                : undefined
            }
          >
            All Lineages
          </button>
          {LINEAGES.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                setActiveLineage(l.id);
                setOpenClusterKey(null);
              }}
              className="atlas-btn flex items-center gap-1.5 px-2.5 py-1 text-[11px]"
              style={
                activeLineage === l.id
                  ? { borderColor: l.color, backgroundColor: 'var(--surface-alt)', color: 'var(--ink)' }
                  : undefined
              }
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.color }} />
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-[11px]">
          <span className="font-mono-archival uppercase" style={{ color: 'var(--ink-muted)' }}>Arcs:</span>
          {(['lineage', 'chronological', 'none'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setArcMode(m)}
              className="atlas-btn px-2 py-1 capitalize"
              style={
                arcMode === m
                  ? { borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface-alt)', fontWeight: 600 }
                  : undefined
              }
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Map Canvas */}
      <div
        className="relative overflow-hidden border"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--map-ocean)',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" role="img" aria-label="World map showing AI history milestones">
          <g>
            {countryPaths.map((c) => (
              <path
                key={c.key}
                d={c.d}
                fill="var(--map-land)"
                stroke="var(--map-stroke)"
                strokeWidth="0.65"
              />
            ))}
          </g>

          <g opacity="0.5">
            {arcs.map((a) => (
              <path
                key={a.key}
                d={a.d}
                fill="none"
                stroke={a.color}
                strokeWidth="1.1"
                strokeDasharray="3.5 3.5"
              />
            ))}
          </g>

          <g>
            {clusters.map((cluster) => {
              const count = cluster.items.length;
              const isMulti = count > 1;
              const isOpen = openClusterKey === cluster.key;
              return (
                <g
                  key={cluster.key}
                  transform={`translate(${cluster.x}, ${cluster.y})`}
                  onClick={() => {
                    if (isMulti) {
                      setOpenClusterKey(isOpen ? null : cluster.key);
                    } else {
                      setOpenClusterKey(null);
                      onSelect(cluster.items[0].id);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isMulti) setOpenClusterKey(isOpen ? null : cluster.key);
                      else onSelect(cluster.items[0].id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={
                    isMulti
                      ? `${count} milestones in ${cluster.region}`
                      : `${eventsText[cluster.items[0].id]?.title || cluster.items[0].id}`
                  }
                  className="cursor-pointer focus:outline-none"
                >
                  {isOpen && (
                    <circle r={isMulti ? 13 : 9} fill="none" stroke="var(--accent)" strokeWidth="1.8" opacity="0.7" />
                  )}
                  <circle
                    r={isMulti ? 9.5 : 5.4}
                    fill={cluster.primaryColor}
                    stroke="var(--surface)"
                    strokeWidth="1.8"
                  />
                  {isMulti && (
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#ffffff"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                    >
                      {count}
                    </text>
                  )}
                  <title>
                    {isMulti
                      ? `${cluster.region}: ${count} milestones (click to choose)`
                      : `${eventsText[cluster.items[0].id]?.displayDate} — ${eventsText[cluster.items[0].id]?.title}`}
                  </title>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Multi-event cluster picker panel */}
        {openCluster && (
          <div
            className="atlas-card absolute bottom-3 end-3 z-20 max-h-64 w-80 max-w-[calc(100%-1.5rem)] overflow-y-auto p-3 shadow-xl thin-scroll"
            style={{ backgroundColor: 'var(--surface-elevated)', borderColor: 'var(--border-strong)' }}
          >
            <div className="mb-2 flex items-center justify-between border-b pb-1.5" style={{ borderColor: 'var(--border)' }}>
              <div>
                <div className="font-mono-archival text-[10px] uppercase tracking-[0.15em]" style={{ color: 'var(--accent)' }}>
                  {openCluster.items.length} Co-located Milestones
                </div>
                <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>{openCluster.region}</div>
              </div>
              <button
                type="button"
                onClick={() => setOpenClusterKey(null)}
                className="atlas-btn px-2 py-0.5 text-[10px]"
              >
                ✕
              </button>
            </div>
            <div className="space-y-1">
              {openCluster.items.map((item) => {
                const t = eventsText[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    className="atlas-btn flex w-full flex-col items-start px-2.5 py-2 text-start"
                  >
                    <span className="citation-ltr font-mono-archival text-[10px]" style={{ color: 'var(--accent)' }}>
                      {t?.displayDate || formatYear(item.yearStart)}
                    </span>
                    <span className="font-editorial text-sm font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                      {t?.title || item.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
        <span className="font-editorial italic">
          Numbered markers group co-located hubs (e.g., MIT, Princeton, San Francisco). Click any marker to inspect its dossier.
        </span>
        <span className="font-mono-archival text-[10px] uppercase">
          {clusters.length} unique locations
        </span>
      </figcaption>
    </figure>
  );
}
