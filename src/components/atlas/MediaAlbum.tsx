import { useEffect, useState } from 'react';

export interface MediaItem {
  src: string;
  kind: 'portrait' | 'manuscript' | 'machine' | 'diagram' | 'software' | 'event' | 'book' | 'artifact';
  caption: string;
  credit: string;
  license: string;
  sourceUrl: string;
  commonsTitle?: string;
  width?: number;
  height?: number;
}

const KIND_LABELS: Record<MediaItem['kind'], string> = {
  portrait: 'Portrait',
  manuscript: 'Manuscript',
  machine: 'Machine',
  diagram: 'Diagram',
  software: 'Software',
  event: 'Historical Site',
  book: 'Publication',
  artifact: 'Artifact',
};

interface Props {
  items: MediaItem[];
  base: string;
  title: string;
}

export default function MediaAlbum({ items, base, title }: Props) {
  const [idx, setIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setIdx(0);
    setZoomed(false);
  }, [title, items.length]);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        setIdx((i) => (i + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        setIdx((i) => (i - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [zoomed, items.length]);

  if (!items || items.length === 0) return null;

  const active = items[idx] || items[0];
  const fullSrc = (src: string) => (src.startsWith('http') ? src : `${base}${src}`);

  return (
    <div className="space-y-3">
      {/* Main Interactive Plate */}
      <figure
        className="atlas-card overflow-hidden"
        style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
      >
        <div className="group relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-black/5">
          <img
            src={fullSrc(active.src)}
            alt={active.caption}
            onClick={() => setZoomed(true)}
            className="h-full w-full cursor-zoom-in object-contain transition duration-300 group-hover:scale-[1.02]"
          />

          {/* Kind badge */}
          <span
            className="pointer-events-none absolute start-2.5 top-2.5 border px-2 py-0.5 font-mono-archival text-[9px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--surface) 88%, transparent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            {KIND_LABELS[active.kind] || active.kind}
          </span>

          {/* Counter & Zoom button */}
          <div className="absolute end-2.5 top-2.5 flex items-center gap-1.5">
            {items.length > 1 && (
              <span
                className="font-mono-archival border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--surface) 88%, transparent)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                {idx + 1} / {items.length}
              </span>
            )}
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="Inspect image fullscreen"
              className="atlas-btn px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm"
              style={{ backgroundColor: 'color-mix(in srgb, var(--surface) 90%, transparent)' }}
            >
              ⤢ Zoom
            </button>
          </div>

          {/* Prev / Next arrows inside album */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIdx((i) => (i - 1 + items.length) % items.length);
                }}
                aria-label="Previous image"
                className="absolute start-2.5 top-1/2 -translate-y-1/2 cursor-pointer border px-2.5 py-1.5 text-sm font-bold backdrop-blur-sm transition hover:scale-105"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--surface) 88%, transparent)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIdx((i) => (i + 1) % items.length);
                }}
                aria-label="Next image"
                className="absolute end-2.5 top-1/2 -translate-y-1/2 cursor-pointer border px-2.5 py-1.5 text-sm font-bold backdrop-blur-sm transition hover:scale-105"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--surface) 88%, transparent)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                ›
              </button>
            </>
          )}
        </div>

        <figcaption
          className="flex flex-wrap items-baseline justify-between gap-2 border-t px-3.5 py-2.5 text-xs"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="min-w-0">
            <div className="font-editorial font-semibold" style={{ color: 'var(--ink)' }}>
              {active.caption}
            </div>
            <div className="truncate font-mono-archival text-[10px]" style={{ color: 'var(--ink-muted)' }}>
              {active.credit} &middot; {active.license}
            </div>
          </div>
          <a
            href={active.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="citation-ltr shrink-0 font-mono-archival text-[10px] underline"
            style={{ color: 'var(--accent-2)' }}
          >
            Source ↗
          </a>
        </figcaption>
      </figure>

      {/* Interactive Thumbnail Filmstrip */}
      {items.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 thin-scroll">
          {items.map((item, i) => {
            const isActive = i === idx;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setIdx(i)}
                className="group relative flex w-28 shrink-0 cursor-pointer flex-col overflow-hidden border text-start transition"
                style={{
                  borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                  borderWidth: isActive ? '2px' : '1px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--surface)',
                  opacity: isActive ? 1 : 0.72,
                }}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-black/5">
                  <img
                    src={fullSrc(item.src)}
                    alt={item.caption}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="truncate px-1.5 py-1 font-mono-archival text-[9px] uppercase" style={{ color: isActive ? 'var(--accent)' : 'var(--ink-muted)' }}>
                  {KIND_LABELS[item.kind] || item.kind}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {zoomed && (
        <div
          className="drawer-backdrop fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={(e) => {
            e.stopPropagation();
            setZoomed(false);
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomed(false);
            }}
            className="absolute end-4 top-4 cursor-pointer border border-white/30 bg-black/60 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-white hover:bg-white hover:text-black"
          >
            Close (ESC)
          </button>

          <img
            src={fullSrc(active.src)}
            alt={active.caption}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78vh] max-w-[92vw] object-contain shadow-2xl"
          />

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-4 flex flex-wrap items-center justify-center gap-4 text-center text-white"
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => setIdx((i) => (i - 1 + items.length) % items.length)}
                className="cursor-pointer border border-white/30 px-3 py-1 text-xs hover:bg-white hover:text-black"
              >
                ‹ Prev
              </button>
            )}
            <div>
              <div className="font-editorial text-base font-semibold">{active.caption}</div>
              <div className="font-mono-archival text-[11px] text-white/70">
                {active.credit} &middot; {active.license}{' '}
                <a href={active.sourceUrl} target="_blank" rel="noopener noreferrer" className="ms-2 underline text-sky-300">
                  Commons ↗
                </a>
              </div>
            </div>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => setIdx((i) => (i + 1) % items.length)}
                className="cursor-pointer border border-white/30 px-3 py-1 text-xs hover:bg-white hover:text-black"
              >
                Next ›
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
