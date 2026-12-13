import { Database } from 'lucide-react';
import { SLIDE_01 } from '../data/presentationData';

const TONE_MAP = {
  rose: 'border-rose-500/30 bg-rose-950/20 text-rose-300',
  emerald: 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300',
  cyan: 'border-cyan-500/30 bg-cyan-950/20 text-cyan-300',
} as const;

/**
 * Slide 01: Restaurant Database & ERD System Overview.
 */
export default function TopSlides() {
  return (
    <section
      id="slide-01"
      data-scene="3d-card"
      dir="rtl"
      className="glass-panel rounded-3xl p-6 sm:p-10"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
        <Database className="h-3.5 w-3.5" />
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
  );
}
