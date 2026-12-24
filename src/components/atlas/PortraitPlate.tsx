import { LINEAGE_COLOR, formatYear, type YearFormatLabels } from './constants';

interface Props {
  initials: string;
  figure: string;
  yearStart: number;
  lineage: string;
  size?: 'sm' | 'md' | 'lg';
  imageUrl?: string;
  albumCount?: number;
  yearFormat?: YearFormatLabels;
}

export default function PortraitPlate({
  initials,
  figure,
  yearStart,
  lineage,
  size = 'md',
  imageUrl,
  albumCount,
  yearFormat,
}: Props) {
  const color = LINEAGE_COLOR[lineage] || 'var(--accent)';
  const dims =
    size === 'sm'
      ? 'h-12 w-12 text-base'
      : size === 'lg'
      ? 'h-24 w-24 text-3xl'
      : 'h-16 w-16 text-xl';

  if (imageUrl) {
    return (
      <div
        className={`group/plate relative shrink-0 overflow-hidden border ${dims}`}
        style={{
          borderColor: 'var(--border-strong)',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: 'var(--surface-alt)',
        }}
      >
        <img
          src={imageUrl}
          alt={figure}
          className="h-full w-full object-cover object-top transition duration-300 group-hover/plate:scale-105"
          loading="lazy"
        />
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px]"
          style={{ backgroundColor: color }}
        />
        {albumCount && albumCount > 1 && size !== 'sm' && (
          <span
            className="pointer-events-none absolute bottom-1 end-1 border px-1 py-0.5 font-mono-archival text-[8px] font-bold leading-none"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--surface) 88%, transparent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            +{albumCount - 1}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex shrink-0 flex-col items-center justify-center overflow-hidden border ${dims}`}
      style={{
        borderColor: color,
        backgroundColor: 'var(--surface-alt)',
        borderRadius: 'var(--radius-sm)',
        color: 'var(--ink)',
      }}
      aria-hidden="true"
    >
      <span
        className="absolute start-1 top-1 h-1.5 w-1.5 border-s border-t opacity-65"
        style={{ borderColor: color }}
      />
      <span
        className="absolute bottom-1 end-1 h-1.5 w-1.5 border-b border-e opacity-65"
        style={{ borderColor: color }}
      />
      <span
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ backgroundColor: color }}
      />
      <span className="font-editorial font-semibold leading-none tracking-tight">
        {initials}
      </span>
      {size !== 'sm' && (
        <span
          className="citation-ltr font-mono-archival mt-1 text-[8px] font-medium uppercase tracking-[0.06em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          {formatYear(yearStart, true, yearFormat)}
        </span>
      )}
    </div>
  );
}
