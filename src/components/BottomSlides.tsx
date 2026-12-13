import { CheckCircle2, Database } from 'lucide-react';
import { CLOSING_SLIDE, SAMPLE_DATA_SLIDE } from '../data/presentationData';
import SqlCodeViewer from './SqlCodeViewer';

/**
 * Sample Database Table + SQL DDL + Closing Summary Slides (non-encryption parts only).
 */
export default function BottomSlides() {
  return (
    <div className="space-y-16">
      {/* ==================== SAMPLE DATA & SQL ==================== */}
      <section
        id="slide-sample"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <Database className="h-3.5 w-3.5" />
          {SAMPLE_DATA_SLIDE.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {SAMPLE_DATA_SLIDE.title}
        </h2>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <h3 dir="ltr" className="mb-3 font-mono text-base font-bold text-cyan-300">
            {SAMPLE_DATA_SLIDE.tableHeading}
          </h3>
          <div className="overflow-x-auto">
            <table dir="ltr" className="w-full text-left font-mono text-sm">
              <thead className="border-b border-slate-800 bg-slate-950 text-cyan-300">
                <tr>
                  <th className="px-4 py-2.5">Customer_ID (PK)</th>
                  <th className="px-4 py-2.5">Name</th>
                  <th className="px-4 py-2.5">Phone</th>
                  <th className="px-4 py-2.5">Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {SAMPLE_DATA_SLIDE.rows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-800/40">
                    <td className="px-4 py-2.5 text-slate-300">{row.id}</td>
                    <td className="px-4 py-2.5 font-bold text-cyan-200">{row.name}</td>
                    <td className="px-4 py-2.5 text-slate-300">{row.phone}</td>
                    <td className="px-4 py-2.5 font-bold text-cyan-200">{row.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6">
          <SqlCodeViewer
            block={{
              title: 'RESTAURANT Database DDL (SQL)',
              code: SAMPLE_DATA_SLIDE.sqlCode,
            }}
          />
        </div>

        <p className="mt-5 rounded-xl border-r-4 border-cyan-400 bg-cyan-950/25 px-4 py-3 text-sm text-cyan-200">
          {SAMPLE_DATA_SLIDE.note}
        </p>
      </section>

      {/* ==================== CLOSING SLIDE ==================== */}
      <section
        id="slide-closing"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {CLOSING_SLIDE.tag}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {CLOSING_SLIDE.title}
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {CLOSING_SLIDE.cards.map((card) => (
            <div
              key={card.heading}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <h3 className="text-base font-bold text-cyan-300">{card.heading}</h3>
              {card.body && (
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{card.body}</p>
              )}
              {card.lines && (
                <ul className="mt-2.5 space-y-1 text-sm text-slate-200">
                  {card.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="bg-gradient-to-r from-cyan-300 via-white to-emerald-300 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
            {CLOSING_SLIDE.closingHero}
          </p>
        </div>
      </section>
    </div>
  );
}
