import { Award, ShieldCheck, UserCheck } from 'lucide-react';
import { COVER_DATA } from '../data/presentationData';
import CisLogoBadge from './CisLogoBadge';

/**
 * Closing showcase re-displaying the static CIS New Cairo logo, course/project title,
 * professor name, and interactive spotlight cards for all contributing students.
 */
export default function CreditsFooter() {
  return (
    <footer
      id="credits"
      data-scene="3d-card"
      dir="rtl"
      className="glass-panel rounded-3xl p-6 sm:p-10"
    >
      <div className="flex flex-col items-center justify-between gap-6 border-b border-cyan-500/20 pb-8 md:flex-row">
        <CisLogoBadge size="lg" />

        <div className="text-center md:text-right">
          <p className="text-lg font-bold text-cyan-300 sm:text-xl">
            {COVER_DATA.institute}
          </p>
          <p className="text-sm text-slate-300">{COVER_DATA.department}</p>
          <h2 className="mt-2 bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
            {COVER_DATA.projectTitle}
          </h2>
          <p className="mt-2 inline-flex items-center gap-2 text-base font-bold text-emerald-300">
            <Award className="h-4 w-4" />
            <span>
              {COVER_DATA.supervisorHeading} {COVER_DATA.supervisorName}
            </span>
          </p>
        </div>
      </div>

      {/* Student Spotlight Cards */}
      <div className="mt-8">
        <div className="mb-4 flex items-center gap-2 text-cyan-300">
          <UserCheck className="h-5 w-5" />
          <h3 className="text-lg font-bold">{COVER_DATA.studentsHeading}</h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COVER_DATA.students.map((student) => (
            <div
              key={student.code}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_12px_30px_rgba(6,182,212,0.2)]"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/35 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-300">
                  0{student.number}
                </span>
                <span
                  dir="ltr"
                  className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300"
                >
                  {student.code}
                </span>
              </div>
              <p className="mt-4 text-base font-bold text-white transition group-hover:text-cyan-200">
                {student.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        dir="ltr"
        className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5 text-xs text-slate-400"
      >
        <span className="inline-flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="h-4 w-4" />
          Offline-Ready Enterprise Cybersecurity Presentation
        </span>
        <span>SQL Database Encryption for a Restaurant ERD</span>
      </div>
    </footer>
  );
}
