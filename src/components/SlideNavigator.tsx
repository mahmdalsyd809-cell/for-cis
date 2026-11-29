import { ChevronDown, ChevronUp } from 'lucide-react';

export interface SectionNavItem {
  id: string;
  label: string;
  badge: string;
}

interface SlideNavigatorProps {
  sections: SectionNavItem[];
  activeId: string;
  onJump: (id: string) => void;
  onStep: (direction: -1 | 1) => void;
}

/**
 * Floating side navigator with live active-section tracking and arrow buttons.
 */
export default function SlideNavigator({
  sections,
  activeId,
  onJump,
  onStep,
}: SlideNavigatorProps) {
  return (
    <aside
      aria-label="Presentation Slide Navigator"
      className="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-cyan-500/25 bg-slate-950/85 p-2.5 backdrop-blur-md shadow-2xl xl:flex"
    >
      <button
        type="button"
        onClick={() => onStep(-1)}
        title="Previous Section (Arrow Up)"
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
      >
        <ChevronUp className="h-4 w-4" />
      </button>

      <div className="flex flex-col gap-1.5 py-1">
        {sections.map((section) => {
          const isActive = section.id === activeId;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onJump(section.id)}
              className={`group flex cursor-pointer items-center gap-2 rounded-xl px-2.5 py-1.5 text-left transition ${
                isActive
                  ? 'border border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                  : 'border border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full transition ${
                  isActive
                    ? 'bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.9)]'
                    : 'bg-slate-600 group-hover:bg-cyan-400'
                }`}
              />
              <span className="font-mono text-[10px] font-bold text-cyan-400/80">
                {section.badge}
              </span>
              <span dir="rtl" className="max-w-[125px] truncate text-xs font-medium">
                {section.label}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onStep(1)}
        title="Next Section (Arrow Down)"
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </aside>
  );
}
