import { Fragment } from 'react';
import MathFormula from './MathFormula';

interface Props {
  text: string;
  onOpenEvent?: (id: string) => void;
}

const TOKEN_RE =
  /(\[\[event:([^|\]]+)\|([^\]]+)\]\]|\[\[ext:([^|\]]+)\|([^\]]+)\]\]|\[\[math:([^\]]+)\]\]|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;

export default function RichText({ text, onOpenEvent }: Props) {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<Fragment key={key++}>{text.slice(lastIndex, match.index)}</Fragment>);
    }

    if (match[2] && match[3]) {
      const eventId = match[2];
      const label = match[3];
      nodes.push(
        <button
          key={key++}
          type="button"
          onClick={() => onOpenEvent?.(eventId)}
          className="cursor-pointer border-b border-dotted font-medium transition hover:border-solid"
          style={{ borderColor: 'var(--accent-2)', color: 'var(--accent-2)' }}
        >
          {label}
        </button>
      );
    } else if (match[4] && match[5]) {
      const href = match[4];
      const label = match[5];
      nodes.push(
        <a
          key={key++}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="citation-ltr border-b border-dotted font-medium transition hover:border-solid"
          style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
        >
          {label} ↗
        </a>
      );
    } else if (match[6]) {
      nodes.push(<MathFormula key={key++} tex={match[6]} />);
    } else if (match[7]) {
      nodes.push(<strong key={key++}>{match[7]}</strong>);
    } else if (match[8]) {
      nodes.push(<em key={key++}>{match[8]}</em>);
    } else if (match[9]) {
      nodes.push(<code key={key++}>{match[9]}</code>);
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={key++}>{text.slice(lastIndex)}</Fragment>);
  }

  return <>{nodes}</>;
}
