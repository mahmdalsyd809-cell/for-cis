import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  Database,
  Link2,
  Lock,
  ShieldCheck,
  Table2,
  Unlock,
} from 'lucide-react';
import { SLIDE_03_04, type ErdEdge, type ErdEntity } from '../data/presentationData';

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

/**
 * Slides 03 & 04: Interactive Restaurant ERD (with SVG relationship highlighting
 * & GSAP Caesar scramble toggle) + 7-table Database Schema cards.
 */
export default function InteractiveERD() {
  const [isEncrypted, setIsEncrypted] = useState(false);
  const [activeEntityId, setActiveEntityId] = useState<string | null>('Customer');
  const [scrambledValues, setScrambledValues] = useState<Record<string, string>>({});
  const [edgeGeometries, setEdgeGeometries] = useState<EdgeGeometry[]>([]);

  const canvasRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const entities = SLIDE_03_04.entities;
  const edges = SLIDE_03_04.edges;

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
      duration: 0.7,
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
            ? 'scale-[1.015] border-cyan-400 bg-slate-900/95 shadow-[0_0_30px_rgba(6,182,212,0.3)]'
            : isConnected
              ? 'border-emerald-400/60 bg-slate-900/90 shadow-[0_0_20px_rgba(16,185,129,0.18)]'
              : isDimmed
                ? 'border-slate-800/70 bg-slate-950/60 opacity-45'
                : 'border-slate-700/80 bg-slate-900/80 hover:border-cyan-400/50'
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-cyan-400" />
            <h3 className="font-mono text-sm font-bold text-white">{entity.englishName}</h3>
          </div>
          <span className="rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
            {entity.role}
          </span>
        </div>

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
                      <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
                        <Lock className="h-3 w-3" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-amber-500/20 px-1.5 py-0.5 text-amber-300">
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
    <div className="space-y-16">
      {/* ==================== SLIDE 03: INTERACTIVE ERD ==================== */}
      <section
        id="slide-03"
        data-scene="3d-card"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div
          dir="rtl"
          className="flex flex-col justify-between gap-4 border-b border-cyan-500/20 pb-6 lg:flex-row lg:items-center"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
              <Link2 className="h-3.5 w-3.5" />
              {SLIDE_03_04.erdTag}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              {SLIDE_03_04.erdTitle}
            </h2>
          </div>

          {/* Encryption Mode Toggle */}
          <div
            dir="ltr"
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/90 p-2"
          >
            <button
              type="button"
              onClick={() => setIsEncrypted(false)}
              className={`flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                !isEncrypted
                  ? 'border border-amber-400/50 bg-amber-500/20 text-amber-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <AlertTriangle className="h-4 w-4" />
              <span>Plaintext / Unsecured</span>
            </button>

            <button
              type="button"
              onClick={() => setIsEncrypted(true)}
              className={`flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                isEncrypted
                  ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Encrypted / Secured (Key = 3)</span>
            </button>
          </div>
        </div>

        {/* Interactive 3-Column ERD Canvas */}
        <div ref={canvasRef} className="relative mt-6">
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            aria-hidden="true"
          >
            {edgeGeometries.map(({ edge, x1, y1, x2, y2, midX, midY }) => {
              const isHighlighted =
                activeEntityId === null || connectedEdgeIds.has(edge.id);

              return (
                <g key={edge.id} opacity={isHighlighted ? 1 : 0.16}>
                  <path
                    d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={isHighlighted ? '#06b6d4' : '#334155'}
                    strokeWidth={isHighlighted ? 2.5 : 1.5}
                  />
                  {isHighlighted && (
                    <path
                      d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      className="erd-flow-line"
                    />
                  )}
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x="-28"
                      y="-13"
                      width="56"
                      height="26"
                      rx="13"
                      fill="#0b1120"
                      stroke={isHighlighted ? '#10b981' : '#334155'}
                      strokeWidth="1.2"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="11"
                      fontWeight="bold"
                    >
                      {edge.cardinality}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
            <div className="flex flex-col justify-between gap-5">
              {getColumnByGrid(0).map(renderEntityCard)}
            </div>
            <div className="flex flex-col justify-center gap-8">
              {getColumnByGrid(1).map(renderEntityCard)}
            </div>
            <div className="flex flex-col justify-between gap-8">
              {getColumnByGrid(2).map(renderEntityCard)}
            </div>
          </div>
        </div>

        {/* Active Relations & Caption */}
        <div dir="rtl" className="mt-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/75 px-4 py-3">
            <div dir="ltr" className="flex flex-wrap gap-2">
              {(activeEntityId ? activeRelationships : edges).map((rel) => (
                <span
                  key={rel.id}
                  className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
                >
                  {rel.description}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActiveEntityId(null)}
              className="cursor-pointer rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-cyan-300 hover:border-cyan-400"
            >
              Show All
            </button>
          </div>

          <p className="text-base text-slate-200">{SLIDE_03_04.erdCaption}</p>
          <p className="text-xs text-slate-400">{SLIDE_03_04.erdSource}</p>
        </div>
      </section>

      {/* ==================== SLIDE 04: DATABASE SCHEMA ==================== */}
      <section
        id="slide-04"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="mb-6 flex items-center gap-3 border-b border-cyan-500/20 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
            <Table2 className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-emerald-300">
              {SLIDE_03_04.schemaTag}
            </span>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              {SLIDE_03_04.schemaTitle}
            </h2>
          </div>
        </div>

        <div dir="ltr" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {entities.map((entity) => (
            <div
              key={entity.id}
              className="rounded-2xl border border-cyan-500/25 bg-slate-900/70 p-4 transition hover:border-emerald-400/50"
            >
              <strong className="font-mono text-base font-bold text-emerald-300">
                {entity.englishName}
              </strong>
              <div className="mt-2.5 space-y-1 font-mono text-xs text-slate-200">
                {entity.schemaFields.map((field) => (
                  <div
                    key={field}
                    className="rounded border border-slate-800 bg-slate-950/70 px-2.5 py-1"
                  >
                    {field}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-slate-400">{SLIDE_03_04.schemaSource}</p>
      </section>
    </div>
  );
}
