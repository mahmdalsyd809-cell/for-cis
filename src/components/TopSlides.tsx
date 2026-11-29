import { ArrowRight, ShieldCheck, Workflow } from 'lucide-react';
import { SLIDE_01, SLIDE_02 } from '../data/presentationData';

const TONE_MAP = {
  rose: 'border-rose-500/30 bg-rose-950/20 text-rose-300',
  emerald: 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300',
  cyan: 'border-cyan-500/30 bg-cyan-950/20 text-cyan-300',
  amber: 'border-amber-500/30 bg-amber-950/20 text-amber-300',
} as const;

/**
 * Slides 01 & 02: System Overview & Data Journey inside the Restaurant Encryption System.
 */
export default function TopSlides() {
  return (
    <div className="space-y-16">
      {/* ==================== SLIDE 01 ==================== */}
      <section
        id="slide-01"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5 animate-pulse" />
          <span>{SLIDE_01.tag}</span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
          {SLIDE_01.title}
        </h1>
        <p
          dir="ltr"
          className="mt-2 bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-left font-mono text-xl font-bold text-transparent sm:text-3xl"
        >
          {SLIDE_01.heroEnglish}
        </p>
        <p className="mt-4 text-base text-slate-200 sm:text-lg">{SLIDE_01.intro}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SLIDE_01.cards.map((card) => (
            <div
              key={card.heading}
              className={`rounded-2xl border p-5 ${TONE_MAP[card.tone]}`}
            >
              <h3 className="text-lg font-extrabold">{card.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== SLIDE 02 ==================== */}
      <section
        id="slide-02"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <Workflow className="h-3.5 w-3.5" />
          <span>{SLIDE_02.tag}</span>
        </div>

        <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
          {SLIDE_02.title}
        </h2>

        <div
          dir="ltr"
          className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-cyan-500/25 bg-slate-950/75 p-5"
        >
          {SLIDE_02.flowSteps.map((step, idx) => (
            <div key={step} className="flex items-center gap-3">
              <span className="rounded-xl border border-cyan-400/35 bg-slate-900 px-4 py-2.5 font-mono text-sm font-bold text-cyan-200 shadow">
                {step}
              </span>
              {idx < SLIDE_02.flowSteps.length - 1 && (
                <ArrowRight className="h-4 w-4 text-emerald-400" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {SLIDE_02.cards.map((card) => (
            <div
              key={card.heading}
              className={`rounded-2xl border p-5 text-center ${TONE_MAP[card.tone]}`}
            >
              <h3 className="text-sm font-bold">{card.heading}</h3>
              <p dir="ltr" className="mt-3 font-mono text-3xl font-extrabold text-white">
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-slate-400">{SLIDE_02.source}</p>
      </section>
    </div>
  );
}
