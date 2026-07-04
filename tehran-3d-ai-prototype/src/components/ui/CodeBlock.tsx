import { useState } from 'react';
import { cn } from '@/utils/cn';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language = 'openscad' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    if (navigator.vibrate) navigator.vibrate(10);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineCount = code.split('\n').length;

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-white/5 bg-black/40">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-5 items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-rose-500/60" />
            <div className="h-2 w-2 rounded-full bg-amber-500/60" />
            <div className="h-2 w-2 rounded-full bg-emerald-500/60" />
          </div>
          <span className="ml-2 text-[11px] font-medium text-white/30 uppercase tracking-wider">
            {language}
          </span>
          <span className="text-[10px] text-white/20">{lineCount} lines</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-white/40 transition-all hover:bg-white/5 hover:text-white/70 active:scale-95"
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <div className={cn("overflow-hidden transition-all duration-300", expanded ? 'max-h-[2000px]' : 'max-h-[240px]')}>
        <pre className="overflow-x-auto p-4 text-[13px] leading-[1.6]">
          <code className="font-mono text-emerald-300/90">
            {code.split('\n').map((line, i) => (
              <div key={i} className="flex">
                <span className="mr-4 inline-block w-8 text-right text-[11px] text-white/15 select-none shrink-0">
                  {i + 1}
                </span>
                <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Expand/Collapse */}
      {lineCount > 12 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-center gap-1.5 border-t border-white/5 py-2 text-xs font-medium text-white/30 transition-all hover:bg-white/5 hover:text-white/60"
        >
          {expanded ? (
            <>Collapse <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15" /></svg></>
          ) : (
            <>Show all {lineCount} lines <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg></>
          )}
        </button>
      )}
    </div>
  );
}

function renderHighlightedLine(line: string): React.ReactNode {
  // Handle comments
  const commentIndex = line.indexOf('//');
  let beforeComment = commentIndex >= 0 ? line.substring(0, commentIndex) : line;
  const comment = commentIndex >= 0 ? line.substring(commentIndex) : '';

  // Apply syntax highlighting via simple tokenization
  const tokens: { pattern: RegExp; className: string }[] = [
    { pattern: /("[^"]*")/g, className: 'text-amber-300/80' },
    { pattern: /\b(module|function|if|else|for|let|in|echo|assert|intersection|union|difference|hull|minkowski|linear_extrude|rotate_extrude|projection|render|children|parent)\b/g, className: 'text-purple-300/90 font-medium' },
    { pattern: /\b(cube|sphere|cylinder|polyhedron|square|circle|polygon|text|import|color|translate|rotate|scale|resize|mirror|multmatrix|offset|surface)\b/g, className: 'text-sky-300/90' },
    { pattern: /\b(true|false|undef)\b/g, className: 'text-amber-300/80' },
    { pattern: /\b(\d+\.?\d*)\b/g, className: 'text-emerald-300/90' },
  ];

  const textToHighlight = beforeComment;
  const spans = applyTokenHighlighting(textToHighlight, tokens);

  return (
    <>
      {spans}
      {comment && <span className="text-white/20 italic">{comment}</span>}
    </>
  );
}

function applyTokenHighlighting(text: string, tokens: { pattern: RegExp; className: string }[]): React.ReactNode[] {
  const result: React.ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  // Find all matches across all token patterns
  const matches: { index: number; length: number; text: string; className: string }[] = [];

  for (const token of tokens) {
    let match;
    token.pattern.lastIndex = 0;
    while ((match = token.pattern.exec(text)) !== null) {
      matches.push({
        index: match.index,
        length: match[0].length,
        text: match[0],
        className: token.className,
      });
    }
  }

  // Sort by position
  matches.sort((a, b) => a.index - b.index);

  // Handle overlapping matches
  const filtered: typeof matches = [];
  for (const m of matches) {
    if (filtered.length === 0 || m.index >= filtered[filtered.length - 1].index + filtered[filtered.length - 1].length) {
      filtered.push(m);
    }
  }

  for (const m of filtered) {
    if (m.index > lastIndex) {
      result.push(<span key={key++}>{text.substring(lastIndex, m.index)}</span>);
    }
    result.push(<span key={key++} className={m.className}>{m.text}</span>);
    lastIndex = m.index + m.length;
  }

  if (lastIndex < text.length) {
    result.push(<span key={key++}>{text.substring(lastIndex)}</span>);
  }

  return result.length > 0 ? result : [<span key="0">{text}</span>];
}
