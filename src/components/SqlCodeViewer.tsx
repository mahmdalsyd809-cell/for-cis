import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface SqlCodeBlock {
  title: string;
  pageRef?: string;
  code: string;
}

interface SqlCodeViewerProps {
  block: SqlCodeBlock;
}

const SQL_KEYWORDS = new Set([
  'CREATE',
  'DATABASE',
  'GO',
  'USE',
  'TABLE',
  'INT',
  'PRIMARY',
  'KEY',
  'VARCHAR',
  'DATE',
  'DECIMAL',
  'FOREIGN',
  'REFERENCES',
  'UNIQUE',
  'INSERT',
  'INTO',
  'VALUES',
  'SELECT',
  'FROM',
  'WHERE',
]);

function highlightSqlLine(line: string) {
  const tokens = line.split(/(\b[A-Za-z_]+\b)/g);
  return tokens.map((token, idx) => {
    if (SQL_KEYWORDS.has(token.toUpperCase())) {
      return (
        <span key={idx} className="font-semibold text-cyan-300">
          {token}
        </span>
      );
    }
    if (/^\d+$/.test(token)) {
      return (
        <span key={idx} className="text-amber-300">
          {token}
        </span>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

/**
 * Terminal-style SQL viewer with syntax highlighting, line numbers, and Copy SQL action.
 */
export default function SqlCodeViewer({ block }: SqlCodeViewerProps) {
  const [copied, setCopied] = useState(false);
  const lines = block.code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-2xl border border-cyan-500/25 bg-[#04070f] shadow-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-200">
            <Terminal className="h-3.5 w-3.5 text-cyan-400" />
            <span>{block.title}</span>
          </div>
          {block.pageRef && (
            <span
              dir="rtl"
              className="rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] text-emerald-300"
            >
              {block.pageRef}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-bold text-cyan-300 transition hover:bg-cyan-500/20"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-300">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy SQL</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4 font-mono text-xs leading-6 sm:text-sm">
        {lines.map((line, idx) => (
          <div key={idx} className="flex gap-4 rounded px-2 hover:bg-slate-900/60">
            <span className="w-7 shrink-0 select-none text-right text-slate-600">
              {idx + 1}
            </span>
            <pre className="whitespace-pre text-slate-200">
              {line.length > 0 ? highlightSqlLine(line) : ' '}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}
