import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  Database,
  KeyRound,
  Link2,
  Lock,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { CHAPTER_THREE, type ErdEdge, type ErdEntity } from '../data/presentationData';

interface EdgeGeometry {
  edge: ErdEdge;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  midX: number;
  midY: number;
}

const CIPHER_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function caesarShift(text: string, shift: number): string {
  return text
    .toUpperCase()
    .split('')
    .map((ch) => {
      const idx = CIPHER_CHARS.indexOf(ch);
      if (idx === -1) return ch;
      return CIPHER_CHARS[(idx + shift + 26) % 26];
    })
    .join('');
}

/**
 * Centerpiece Interactive Restaurant ERD with live SVG relationship lines,
 * node highlighting, and GSAP Caesar cipher scramble toggle.
 */
export default function InteractiveERD() {
  const [isEncrypted, setIsEncrypted] = useState(false);
  const [activeEntityId, setActiveEntityId] = useState<string | null>('Customer');
  const [customPlaintext, setCustomPlaintext] = useState('AHMED');
  const [scrambledValues, setScrambledValues] = useState<Record<string, string>>({});
  const [edgeGeometries, setEdgeGeometries] = useState<EdgeGeometry[]>([]);

  const canvasRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const entities = CHAPTER_THREE.erdEntities;
  const edges = CHAPTER_THREE.erdEdges;

  // Connected set for active entity highlighting
  const { connectedEntityIds, connectedEdgeIds, activeRelationships } = useMemo(() => {
    if (!activeEntityId) {
      return {
        connectedEntityIds: new Set<string>(),
        connectedEdgeIds: new Set<string>(),
        activeRelationships: [] as ErdEdge[],
      };
    }
    const eIds = new Set<string>([activeEntityId]);
    const rIds = new Set<string>();
    const rels: ErdEdge[] = [];

    for (const edge of edges) {
      if (edge.from === activeEntityId || edge.to === activeEntityId) {
        eIds.add(edge.from);
        eIds.add(edge.to);
        rIds.add(edge.id);
        rels.push(edge);
      }
    }
    return {
      connectedEntityIds: eIds,
      connectedEdgeIds: rIds,
      activeRelationships: rels,
    };
  }, [activeEntityId, edges]);

  // Compute SVG connector coordinates between table cards
  const recomputeLines = () => {
    const container = canvasRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();

    const nextGeometries: EdgeGeometry[] = [];
    for (const edge of edges) {
      const fromEl = cardRefs.current[edge.from];
      const toEl = cardRefs.current[edge.to];
      if (!fromEl || !toEl) continue;

      const r1 = fromEl.getBoundingClientRect();
      const r2 = toEl.getBoundingClientRect();

      const c1x = r1.left - containerRect.left + r1.width / 2;
      const c1y = r1.top - containerRect.top + r1.height / 2;
      const c2x = r2.left - containerRect.left + r2.width / 2;
      const c2y = r2.top - containerRect.top + r2.height / 2;

      let x1 = c1x;
      let y1 = c1y;
      let x2 = c2x;
      let y2 = c2y;

      // Snap anchors to card edges based on dominant axis
      if (Math.abs(c2x - c1x) > Math.abs(c2y - c1y) * 0.7) {
        if (c2x > c1x) {
          x1 = r1.right - containerRect.left;
          x2 = r2.left - containerRect.left;
        } else {
          x1 = r1.left - containerRect.left;
          x2 = r2.right - containerRect.left;
        }
      } else {
        if (c2y > c1y) {
          y1 = r1.bottom - containerRect.top;
          y2 = r2.top - containerRect.top;
        } else {
          y1 = r1.top - containerRect.top;
          y2 = r2.bottom - containerRect.top;
        }
      }

      nextGeometries.push({
        edge,
        x1,
        y1,
        x2,
        y2,
        midX: (x1 + x2) / 2,
        midY: (y1 + y2) / 2,
      });
    }
    setEdgeGeometries(nextGeometries);
  };

  useLayoutEffect(() => {
    recomputeLines();
    const observer = new ResizeObserver(() => recomputeLines());
    if (canvasRef.current) observer.observe(canvasRef.current);
    window.addEventListener('resize', recomputeLines);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', recomputeLines);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // GSAP Cipher/Scramble Animation when toggling Encryption Mode
  useEffect(() => {
    const encryptedColumns: { key: string; target: string }[] = [];
    for (const entity of entities) {
      for (const col of entity.columns) {
        if (col.encrypted) {
          encryptedColumns.push({
            key: `${entity.id}.${col.name}`,
            target: isEncrypted ? col.cipherSample : col.plainSample,
          });
        }
      }
    }

    const state = { progress: 0 };
    const tween = gsap.to(state, {
      progress: 1,
      duration: 0.75,
      ease: 'power2.out',
      onUpdate: () => {
        const next: Record<string, string> = {};
        for (const item of encryptedColumns) {
          const revealedCount = Math.floor(state.progress * item.target.length);
          let out = '';
          for (let i = 0; i < item.target.length; i++) {
            if (i < revealedCount || state.progress >= 0.99) {
              out += item.target[i];
            } else {
              out += CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
            }
          }
          next[item.key] = out;
        }
        setScrambledValues(next);
      },
    });

    return () => {
      tween.kill();
    };
  }, [isEncrypted, entities]);

  const getColumnByGrid = (colIndex: number): ErdEntity[] =>
    entities
      .filter((entity) => entity.layout.col === colIndex)
      .sort((a, b) => a.layout.row - b.layout.row);

  const renderEntityCard = (entity: ErdEntity) => {
    const isSelected = activeEntityId === entity.id;
    const isConnected = connectedEntityIds.has(entity.id);
    const isDimmed = activeEntityId !== null && !isConnected;

    return (
      <div
        key={entity.id}
        ref={(el) => {
          cardRefs.current[entity.id] = el;
        }}
        onMouseEnter={() => setActiveEntityId(entity.id)}
        onClick={() => setActiveEntityId(entity.id)}
        className={`relative z-10 cursor-pointer rounded-2xl border p-4 transition-all duration-300 ${
          isSelected
            ? 'border-cyan-400 bg-slate-900/95 shadow-[0_0_30px_rgba(6,182,212,0.3)] scale-[1.015]'
            : isConnected
              ? 'border-emerald-400/60 bg-slate-900/90 shadow-[0_0_20px_rgba(16,185,129,0.18)]'
              : isDimmed
                ? 'border-slate-800/70 bg-slate-950/60 opacity-45'
                : 'border-slate-700/80 bg-slate-900/80 hover:border-cyan-400/50'
        }`}
      >
        {/* Table Header */}
        <div className="mb-3 flex items-start justify-between gap-2 border-b border-slate-800 pb-2.5">
          <div>
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-cyan-400" />
              <h3 className="font-mono text-sm font-bold text-white">
                {entity.englishName}
              </h3>
            </div>
            <p dir="rtl" className="mt-0.5 text-xs font-semibold text-cyan-300">
              {entity.arabicName} — {entity.role}
            </p>
          </div>
          <span className="rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-400">
            {entity.columns.length} cols
          </span>
        </div>

        {/* Columns */}
        <div className="space-y-1.5">
          {entity.columns.map((col) => {
            const cellKey = `${entity.id}.${col.name}`;
            const displayedSample = col.encrypted
              ? (scrambledValues[cellKey] ?? (isEncrypted ? col.cipherSample : col.plainSample))
              : col.plainSample;

            return (
              <div
                key={col.name}
                className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition ${
                  col.encrypted
                    ? isEncrypted
                      ? 'border-emerald-500/40 bg-emerald-950/35'
                      : 'border-amber-500/40 bg-amber-950/25'
                    : 'border-slate-800/80 bg-slate-950/60'
                }`}
              >
                <div className="flex min-w-0 items-center gap-1.5">
                  {col.keyBadge && (
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        col.keyBadge.includes('PK')
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'bg-purple-500/20 text-purple-300'
                      }`}
                    >
                      {col.keyBadge}
                    </span>
                  )}
                  <span className="truncate font-mono font-semibold text-slate-100">
                    {col.name}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      col.encrypted
                        ? isEncrypted
                          ? 'text-emerald-300'
                          : 'text-amber-300'
                        : 'text-slate-400'
                    }`}
                  >
                    {displayedSample}
                  </span>

                  {col.encrypted ? (
                    isEncrypted ? (
                      <span
                        title="Encrypted via Caesar Cipher (Key = 3)"
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300"
                      >
                        <Lock className="h-3 w-3" />
                      </span>
                    ) : (
                      <span
                        title="Unsecured Plaintext"
                        className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300"
                      >
                        <Unlock className="h-3 w-3" />
                      </span>
                    )
                  ) : (
                    <span className="font-mono text-[10px] text-slate-500">{col.type}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section
      id="interactive-erd"
      data-scene="3d-card"
      className="glass-panel rounded-3xl p-6 sm:p-10"
    >
      {/* Header */}
      <div
        dir="rtl"
        className="flex flex-col justify-between gap-4 border-b border-cyan-500/20 pb-6 lg:flex-row lg:items-center"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
            <Link2 className="h-3.5 w-3.5" />
            Interactive Restaurant ERD &amp; Caesar Encryption Visualizer
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
            {CHAPTER_THREE.chapterHeading} — {CHAPTER_THREE.chapterSubHeading}
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            اضغط أو مرّر المؤشر على أي جدول لعرض العلاقات والمفاتيح، وبدّل وضع التشفير لمشاهدة تشفير الأعمدة الحساسة.
          </p>
        </div>

        {/* Prominent Encryption Mode Switch */}
        <div
          dir="ltr"
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/90 p-2"
        >
          <button
            type="button"
            onClick={() => setIsEncrypted(false)}
            className={`flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              !isEncrypted
                ? 'bg-amber-500/20 text-amber-300 border border-amber-400/50 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
            <span>Plaintext / Unsecured</span>
          </button>

          <button
            type="button"
            onClick={() => setIsEncrypted(true)}
            className={`flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              isEncrypted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 shadow-[0_0_24px_rgba(16,185,129,0.3)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Encrypted / Secured (Key = 3)</span>
          </button>
        </div>
      </div>

      {/* Live Status Bar + Legend */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 text-slate-300">
            <span className="inline-block h-0.5 w-6 border-t-2 border-dashed border-cyan-400" />
            <span dir="rtl">{CHAPTER_THREE.legend.partial}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-slate-300">
            <span className="inline-block h-1 w-6 border-y border-emerald-400" />
            <span dir="rtl">{CHAPTER_THREE.legend.total}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <Lock className="h-3.5 w-3.5 text-emerald-400" />
            <span>Encrypted Fields: Customer.Name, Customer.Address, Employee.Name</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setActiveEntityId(null)}
          className="cursor-pointer rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-400/60"
        >
          Show All Nodes
        </button>
      </div>

      {/* Interactive 3-Column ERD Canvas with SVG Connectors */}
      <div ref={canvasRef} className="relative mt-6">
        {/* SVG Layer behind cards on lg+ */}
        <svg
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="erd-dot-active"
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="5"
              markerHeight="5"
            >
              <circle cx="5" cy="5" r="4" fill="#10b981" />
            </marker>
          </defs>
          {edgeGeometries.map(({ edge, x1, y1, x2, y2, midX, midY }) => {
            const isHighlighted =
              activeEntityId === null || connectedEdgeIds.has(edge.id);
            const isPartial = edge.participation === 'partial';

            return (
              <g key={edge.id} opacity={isHighlighted ? 1 : 0.16}>
                {/* Base relationship line */}
                <path
                  d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke={isHighlighted ? '#06b6d4' : '#334155'}
                  strokeWidth={isHighlighted ? 2.5 : 1.5}
                  strokeDasharray={isPartial ? '6 5' : undefined}
                />
                {/* Animated data-flow pulse */}
                {isHighlighted && (
                  <path
                    d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    className="erd-flow-line"
                  />
                )}
                {/* Relationship pill at midpoint */}
                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-44"
                    y="-14"
                    width="88"
                    height="28"
                    rx="14"
                    fill="#0b1120"
                    stroke={isHighlighted ? '#10b981' : '#334155'}
                    strokeWidth="1.2"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {edge.cardinality} • {edge.verbArabic}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* 3-Column Table Card Grid */}
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
          <div className="flex flex-col justify-between gap-5">
            {getColumnByGrid(0).map(renderEntityCard)}
          </div>
          <div className="flex flex-col justify-center gap-8">
            {getColumnByGrid(1).map(renderEntityCard)}
            {/* Page 12 Multivalued Phone Relational Table Note */}
            <div
              dir="rtl"
              className="rounded-2xl border border-dashed border-cyan-500/35 bg-slate-950/75 p-4 text-xs"
            >
              <p className="font-bold text-cyan-300">
                جدول المخطط العلائقي (ص 12): {CHAPTER_THREE.relationalSchemaPage12Note.customerPhoneTable.title}
              </p>
              <div className="mt-2 flex flex-wrap gap-2 font-mono text-[11px] text-slate-300">
                {CHAPTER_THREE.relationalSchemaPage12Note.customerPhoneTable.columns.map((col) => (
                  <span
                    key={col}
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1"
                  >
                    {col}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8">
            {getColumnByGrid(2).map(renderEntityCard)}
          </div>
        </div>
      </div>

      {/* Selected Entity Relationships Inspector + Live Caesar Tester */}
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <div
          dir="rtl"
          className="rounded-2xl border border-cyan-500/25 bg-slate-900/70 p-5 lg:col-span-2"
        >
          <h3 className="text-sm font-bold text-cyan-300">
            {activeEntityId
              ? `العلاقات المرتبطة بجدول: ${activeEntityId}`
              : 'جميع العلاقات بين الجداول (ص 10)'}
          </h3>
          <div className="mt-3 space-y-2">
            {(activeEntityId ? activeRelationships : edges).map((rel) => (
              <div
                key={rel.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5 text-sm text-slate-200"
              >
                <span>{rel.description}</span>
                <span
                  dir="ltr"
                  className="shrink-0 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300"
                >
                  {rel.cardinality}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Caesar Key=3 Live Preview */}
        <div
          dir="ltr"
          className="rounded-2xl border border-emerald-500/30 bg-slate-900/70 p-5"
        >
          <div className="flex items-center gap-2 text-emerald-300">
            <KeyRound className="h-4 w-4" />
            <h3 className="text-sm font-bold">Live Caesar Shift (+3) Tester</h3>
          </div>
          <label className="mt-3 block text-xs text-slate-400">
            Original Text (English Letters):
            <input
              type="text"
              value={customPlaintext}
              onChange={(e) => setCustomPlaintext(e.target.value)}
              maxLength={20}
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm font-bold uppercase text-white outline-none focus:border-cyan-400"
              placeholder="AHMED"
            />
          </label>
          <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-3 py-2.5">
            <span className="text-xs text-slate-400">Encrypted (Key = 3):</span>
            <span className="font-mono text-sm font-extrabold tracking-wider text-emerald-300">
              {caesarShift(customPlaintext || 'AHMED', 3)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
