import { BookOpen, Shield, Target } from 'lucide-react';
import { CHAPTER_ONE, COVER_DATA, TOC_DATA } from '../data/presentationData';
import CisLogoBadge from './CisLogoBadge';

interface HeroSectionProps {
  onJumpSection: (id: string) => void;
}

const TOC_CHAPTER_TARGETS: Record<string, string> = {
  'الفصل الأول': 'chapter-1',
  'الفصل التانى (تحليل النظام)': 'chapter-2',
  'الفصل الثالث': 'interactive-erd',
  'الفصل الرابع (تنفيذ النظام)': 'chapter-4',
  'الفصل الخامس (حمايه النظام)': 'chapter-5',
};

/**
 * Hero cover stage, verbatim Table of Contents (المحتوى), and Chapter 1 (المقدمه & الأهداف).
 */
export default function HeroSection({ onJumpSection }: HeroSectionProps) {
  return (
    <div className="space-y-16">
      {/* Section 1: Academic Cover Stage */}
      <section
        id="cover"
        data-scene="3d-card"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="flex flex-col items-center justify-between gap-6 border-b border-cyan-500/20 pb-8 lg:flex-row">
          <CisLogoBadge size="lg" />

          <div dir="rtl" className="text-center lg:text-right">
            <p className="text-xl font-bold text-cyan-300 sm:text-2xl">
              {COVER_DATA.institute}
            </p>
            <p className="mt-1 text-base font-medium text-slate-300">
              {COVER_DATA.department}
            </p>
            <p className="mt-3 text-sm text-slate-400">{COVER_DATA.projectLabel}</p>
            <h1 className="mt-1 bg-gradient-to-r from-cyan-300 via-white to-emerald-300 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl">
              {COVER_DATA.projectTitle}
            </h1>
            <p dir="ltr" className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              Enterprise Cybersecurity • SQL Database Encryption for a Restaurant ERD
            </p>
          </div>
        </div>

        {/* Supervisor & Students */}
        <div dir="rtl" className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-emerald-500/25 bg-slate-900/70 p-5">
            <p className="text-sm font-bold text-emerald-400">
              {COVER_DATA.supervisorHeading}
            </p>
            <p className="mt-2 text-2xl font-extrabold text-white">
              {COVER_DATA.supervisorName}
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-slate-900/70 p-5 lg:col-span-2">
            <p className="mb-3 text-sm font-bold text-cyan-300">
              {COVER_DATA.studentsHeading}
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {COVER_DATA.students.map((student) => (
                <div
                  key={student.code}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2"
                >
                  <span className="text-sm font-semibold text-slate-100">
                    {student.number}- {student.name}
                  </span>
                  <span
                    dir="ltr"
                    className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-xs text-cyan-300"
                  >
                    {student.code}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Verbatim Table of Contents */}
      <section
        id="toc"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="mb-6 flex items-center justify-between border-b border-cyan-500/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              {TOC_DATA.title}
            </h2>
          </div>
          <span dir="ltr" className="font-mono text-xs text-slate-400">
            PDF Page 2 • Interactive Index
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TOC_DATA.chapters.map((chapter) => {
            const targetId = TOC_CHAPTER_TARGETS[chapter.chapterTitle] ?? 'chapter-1';
            return (
              <div
                key={chapter.chapterTitle}
                className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/65 p-5 transition hover:border-cyan-400/40"
              >
                <button
                  type="button"
                  onClick={() => onJumpSection(targetId)}
                  className="mb-3 cursor-pointer text-right text-base font-bold text-cyan-300 transition hover:text-emerald-300"
                >
                  {chapter.chapterTitle}
                </button>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  {chapter.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-baseline justify-between gap-2 border-b border-slate-800/70 pb-1 last:border-b-0"
                    >
                      <span>{item.label}</span>
                      <span className="shrink-0 font-mono text-xs text-emerald-400">
                        {item.page}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Chapter 1 - المقدمه & الأهداف */}
      <section
        id="chapter-1"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="mb-8 flex items-center gap-3 border-b border-cyan-500/20 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
            <Shield className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              {CHAPTER_ONE.chapterHeading}
            </h2>
            <p className="text-base font-semibold text-cyan-300">
              {CHAPTER_ONE.introTitle}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-slate-200 sm:text-lg">
          {CHAPTER_ONE.introParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="rounded-2xl border border-slate-800/90 bg-slate-900/55 p-4"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6">
          <div className="mb-4 flex items-center gap-2 text-emerald-300">
            <Target className="h-5 w-5" />
            <h3 className="text-xl font-bold">{CHAPTER_ONE.objectivesTitle}</h3>
          </div>
          <div className="space-y-3 text-base leading-relaxed text-slate-200 sm:text-lg">
            {CHAPTER_ONE.objectivesParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
