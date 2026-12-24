import { useMemo, useState } from 'react';
import { type AtlasEvent, type AtlasSections, type EventTextItem } from './constants';

interface Props {
  events: AtlasEvent[];
  eventsText: Record<string, EventTextItem>;
  copy: AtlasSections['errataSources'];
  onSelect: (id: string) => void;
}

export default function ErrataSourcesView({ events, eventsText, copy, onSelect }: Props) {
  const [sub, setSub] = useState<'errata' | 'matrix' | 'bib' | 'archives'>('errata');
  const [bibQuery, setBibQuery] = useState('');

  const filteredBib = useMemo(() => {
    const q = bibQuery.trim().toLowerCase();
    return [...events]
      .filter((e) => {
        if (!q) return true;
        return (
          (e.citation || '').toLowerCase().includes(q) ||
          (e.figure || '').toLowerCase().includes(q) ||
          e.primarySourceUrl.toLowerCase().includes(q) ||
          (eventsText[e.id]?.title || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.yearStart - b.yearStart);
  }, [events, eventsText, bibQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'errata', label: `${copy.tabs.errata} (${copy.errata.items.length})` },
          { id: 'matrix', label: copy.tabs.matrix },
          { id: 'bib', label: `${copy.tabs.bib} (${events.length})` },
          { id: 'archives', label: `${copy.tabs.archives} (${copy.archives.items.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSub(t.id as typeof sub)}
            className="atlas-btn px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em]"
            style={
              sub === t.id
                ? { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'var(--accent)' }
                : undefined
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {sub === 'errata' && (
        <div className="grid gap-4 md:grid-cols-2">
          {copy.errata.items.map((item) => (
            <article key={item.id} className="atlas-card flex flex-col justify-between gap-4 p-5">
              <div className="space-y-3">
                <div className="border-s-4 ps-3" style={{ borderColor: 'var(--accent)' }}>
                  <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
                    {copy.errata.mythLabel}
                  </div>
                  <p className="font-editorial mt-1 text-base font-semibold" style={{ color: 'var(--ink)' }}>
                    &ldquo;{item.myth}&rdquo;
                  </p>
                </div>
                <div className="border-s-4 ps-3" style={{ borderColor: 'var(--accent-3)' }}>
                  <div className="font-mono-archival text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent-3)' }}>
                    {copy.errata.factLabel}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.fact}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                className="atlas-btn self-start px-3 py-1.5 text-xs font-medium"
                style={{ color: 'var(--accent-2)', borderColor: 'var(--accent-2)' }}
              >
                {copy.errata.openDossier} <span className="icon-directional">&rarr;</span>
              </button>
            </article>
          ))}
        </div>
      )}

      {sub === 'matrix' && (
        <div className="atlas-card overflow-x-auto">
          <table className="archival-table">
            <thead>
              <tr>
                <th>{copy.matrix.colQuestion}</th>
                <th>{copy.matrix.colFigures}</th>
                <th>{copy.matrix.colDossier}</th>
              </tr>
            </thead>
            <tbody>
              {copy.matrix.rows.map((row) => (
                <tr key={row.id + row.q}>
                  <td className="font-medium" style={{ color: 'var(--ink)' }}>{row.q}</td>
                  <td>{row.fig}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => onSelect(row.id)}
                      className="atlas-btn px-2.5 py-1 text-[11px] font-medium"
                      style={{ color: 'var(--accent-2)' }}
                    >
                      {copy.matrix.inspect}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sub === 'bib' && (
        <div className="space-y-4">
          <input
            type="search"
            value={bibQuery}
            onChange={(e) => setBibQuery(e.target.value)}
            placeholder={copy.bib.placeholder}
            className="atlas-input w-full px-4 py-2.5 text-sm"
          />
          <div className="atlas-card overflow-x-auto">
            <table className="archival-table text-xs">
              <thead>
                <tr>
                  <th>{copy.bib.colYear}</th>
                  <th>{copy.bib.colFigure}</th>
                  <th>{copy.bib.colCitation}</th>
                  <th>{copy.bib.colSource}</th>
                </tr>
              </thead>
              <tbody>
                {filteredBib.map((ev) => (
                  <tr key={ev.id}>
                    <td className="citation-ltr font-mono-archival whitespace-nowrap font-semibold" style={{ color: 'var(--accent)' }}>
                      {eventsText[ev.id]?.displayDate || ev.yearStart}
                    </td>
                    <td className="font-medium" style={{ color: 'var(--ink)' }}>{ev.figure || eventsText[ev.id]?.title}</td>
                    <td className="citation-ltr font-mono-archival text-[11px]">{ev.citation || eventsText[ev.id]?.title}</td>
                    <td className="whitespace-nowrap">
                      <a
                        href={ev.primarySourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="citation-ltr font-medium underline"
                        style={{ color: 'var(--accent-2)' }}
                      >
                        {copy.bib.open} &nearr;
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {sub === 'archives' && (
        <div className="grid gap-3 md:grid-cols-2">
          {copy.archives.items.map((a) => (
            <a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="atlas-card-interactive flex flex-col justify-between gap-2 p-4 no-underline"
            >
              <div>
                <div className="font-mono-archival text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
                  {a.org}
                </div>
                <div className="font-editorial mt-1 text-base font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                  {a.title}
                </div>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-secondary)' }}>{a.note}</p>
              </div>
              <span className="citation-ltr font-mono-archival text-[10px] underline" style={{ color: 'var(--accent-2)' }}>
                {copy.archives.openArchive} &nearr;
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
