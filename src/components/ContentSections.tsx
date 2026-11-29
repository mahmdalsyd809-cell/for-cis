import {
  AlertOctagon,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  KeyRound,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Unlock,
  Workflow,
} from 'lucide-react';
import { CHAPTER_FIVE, CHAPTER_FOUR, CHAPTER_TWO } from '../data/presentationData';
import SqlCodeViewer from './SqlCodeViewer';

/**
 * Renders Chapters 2, 4, and 5 verbatim from the PDF in 3D-animated glassmorphic cards.
 */
export default function ContentSections() {
  return (
    <div className="space-y-16">
      {/* ==================== CHAPTER 2: SYSTEM ANALYSIS ==================== */}
      <section
        id="chapter-2"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="mb-8 flex items-center gap-3 border-b border-cyan-500/20 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              {CHAPTER_TWO.chapterHeading} — {CHAPTER_TWO.chapterSubHeading}
            </h2>
            <p className="text-sm font-semibold text-cyan-300">
              {CHAPTER_TWO.analysisTitle}
            </p>
          </div>
        </div>

        {/* Intro & Problem vs Proposed Solution */}
        <div className="space-y-4 text-base leading-relaxed text-slate-200">
          {CHAPTER_TWO.analysisParagraphs.map((p, idx) => (
            <p key={idx} className="rounded-2xl border border-slate-800 bg-slate-900/55 p-4">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-cyan-500/25 bg-slate-900/65 p-5">
            <h3 className="text-lg font-bold text-cyan-300">
              {CHAPTER_TWO.descriptionTitle}
            </h3>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {CHAPTER_TWO.descriptionParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-5">
              <div className="flex items-center gap-2 text-rose-300">
                <ShieldAlert className="h-5 w-5" />
                <h3 className="text-lg font-bold">{CHAPTER_TWO.problemTitle}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                {CHAPTER_TWO.problemParagraph}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5">
              <div className="flex items-center gap-2 text-emerald-300">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="text-lg font-bold">{CHAPTER_TWO.proposedAnalysisTitle}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                {CHAPTER_TWO.proposedAnalysisParagraph}
              </p>
            </div>
          </div>
        </div>

        {/* Mechanism & System Lifecycle Diagram */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5">
            <h3 className="mb-4 text-lg font-bold text-cyan-300">
              {CHAPTER_TWO.mechanismTitle}
            </h3>
            <ol className="space-y-2 text-sm text-slate-200 sm:text-base">
              {CHAPTER_TWO.mechanismSteps.map((step) => (
                <li
                  key={step}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/65 px-3.5 py-2"
                >
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-cyan-500/25 bg-slate-900/65 p-5">
            <div className="mb-4 flex items-center gap-2 text-cyan-300">
              <Workflow className="h-5 w-5" />
              <h3 className="text-lg font-bold">{CHAPTER_TWO.lifecycleTitle}</h3>
            </div>
            <div className="flex flex-col items-center gap-2">
              {CHAPTER_TWO.lifecycleNodes.map((node, idx) => (
                <div key={node.title} className="flex w-full flex-col items-center">
                  <div className="w-full rounded-xl border border-cyan-500/30 bg-slate-950/85 px-4 py-2.5 text-center shadow-md">
                    <p className="text-sm font-bold text-white sm:text-base">{node.title}</p>
                    {node.subtitle && (
                      <p className="mt-0.5 text-xs text-emerald-300">{node.subtitle}</p>
                    )}
                  </div>
                  {idx < CHAPTER_TWO.lifecycleNodes.length - 1 && (
                    <ArrowDown className="my-1 h-4 w-4 text-cyan-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Inputs Table, Processes & Outputs */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5">
            <h3 className="text-lg font-bold text-cyan-300">{CHAPTER_TWO.inputsTitle}</h3>
            <p className="mt-2 text-xs text-slate-300 sm:text-sm">{CHAPTER_TWO.inputsIntro}</p>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-800">
              <table className="w-full text-sm">
                <thead className="bg-slate-950 text-cyan-300">
                  <tr>
                    <th className="px-3 py-2 text-right">المدخلات</th>
                    <th className="px-3 py-2 text-right">الوصف</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-900/50">
                  {CHAPTER_TWO.inputsTable.map((row) => (
                    <tr key={row.inputName}>
                      <td dir="ltr" className="px-3 py-2 text-left font-mono text-xs text-emerald-300">
                        {row.inputName}
                      </td>
                      <td className="px-3 py-2 text-slate-200">{row.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5">
            <h3 className="text-lg font-bold text-cyan-300">{CHAPTER_TWO.processesTitle}</h3>
            <p className="mt-2 text-xs text-slate-300 sm:text-sm">{CHAPTER_TWO.processesIntro}</p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
              {CHAPTER_TWO.processesSteps.map((step) => (
                <li
                  key={step}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-2.5"
                >
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5">
            <h3 className="text-lg font-bold text-cyan-300">{CHAPTER_TWO.outputsTitle}</h3>
            <p className="mt-2 text-xs text-slate-300 sm:text-sm">{CHAPTER_TWO.outputsIntro}</p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
              {CHAPTER_TWO.outputsSteps.map((step) => (
                <li
                  key={step}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-2.5"
                >
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Database Analysis Table & Relationships */}
        <div className="mt-8 rounded-2xl border border-cyan-500/25 bg-slate-900/65 p-5">
          <div className="flex items-center gap-2 text-cyan-300">
            <Database className="h-5 w-5" />
            <h3 className="text-lg font-bold">{CHAPTER_TWO.dbAnalysisTitle}</h3>
          </div>
          <p className="mt-2 text-sm text-slate-200 sm:text-base">
            {CHAPTER_TWO.dbAnalysisIntro}
          </p>

          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-slate-800">
              <table className="w-full text-sm">
                <thead className="bg-slate-950 text-cyan-300">
                  <tr>
                    <th className="px-4 py-2.5 text-right">اسم الجدول</th>
                    <th className="px-4 py-2.5 text-right">وظيفته</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-950/40">
                  {CHAPTER_TWO.dbTablesSummary.map((tbl) => (
                    <tr key={tbl.tableName}>
                      <td dir="ltr" className="px-4 py-2.5 text-left font-mono font-bold text-emerald-300">
                        {tbl.tableName}
                      </td>
                      <td className="px-4 py-2.5 text-slate-200">{tbl.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h4 className="mb-3 text-base font-bold text-emerald-300">
                {CHAPTER_TWO.relationshipsTitle}
              </h4>
              <div className="space-y-2.5">
                {CHAPTER_TWO.relationships.map((rel) => (
                  <div
                    key={rel.pair}
                    className="flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-200"
                  >
                    <span>{rel.description}</span>
                    <span
                      dir="ltr"
                      className="shrink-0 rounded-md border border-cyan-500/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-xs font-bold text-cyan-300"
                    >
                      {rel.cardinality}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CHAPTER 4: SQL IMPLEMENTATION ==================== */}
      <section
        id="chapter-4"
        data-scene="3d-card"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div
          dir="rtl"
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-cyan-500/20 pb-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <FileCode2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                {CHAPTER_FOUR.chapterHeading} — {CHAPTER_FOUR.chapterSubHeading}
              </h2>
              <p className="text-sm text-cyan-300">
                أوامر ال SQL لإنشاء قاعدة بيانات المطعم والجداول السبعة والعلاقات (ص 13 - 15)
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {CHAPTER_FOUR.sqlBlocks.map((block) => (
            <SqlCodeViewer key={block.id} block={block} />
          ))}
        </div>
      </section>

      {/* ==================== CHAPTER 5: SYSTEM PROTECTION ==================== */}
      <section
        id="chapter-5"
        data-scene="3d-card"
        dir="rtl"
        className="glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="mb-8 flex items-center gap-3 border-b border-cyan-500/20 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
            <Lock className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              {CHAPTER_FIVE.chapterHeading} — {CHAPTER_FIVE.chapterSubHeading}
            </h2>
          </div>
        </div>

        {/* Intro & Data Encryption Mechanism */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5">
            <h3 className="text-lg font-bold text-cyan-300">
              {CHAPTER_FIVE.protectionIntroTitle}
            </h3>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {CHAPTER_FIVE.protectionIntroParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/25 bg-slate-900/65 p-5">
            <h3 className="text-lg font-bold text-emerald-300">
              {CHAPTER_FIVE.encryptionMechanismTitle}
            </h3>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {CHAPTER_FIVE.encryptionMechanismParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-4 py-2.5 text-sm">
              <span className="font-bold text-white">{CHAPTER_FIVE.exampleHeading}</span>
              <span className="font-bold text-emerald-300">
                {CHAPTER_FIVE.encryptionKeyLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Caesar Cipher Example Visual + Table (Page 17) */}
        <div className="mt-8 rounded-2xl border border-cyan-500/30 bg-slate-950/80 p-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-1 text-sm font-bold text-emerald-300">
              <KeyRound className="h-4 w-4" />
              <span dir="ltr">{CHAPTER_FIVE.diagramLabels.title}</span>
            </span>
          </div>

          <div className="mt-6 grid items-center gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-amber-500/30 bg-slate-900/80 p-4 text-center">
              <p className="text-xs font-bold text-amber-300">
                {CHAPTER_FIVE.diagramLabels.originalHeader}
              </p>
              <div dir="ltr" className="mt-3 space-y-1 font-mono text-xl font-extrabold text-white">
                {CHAPTER_FIVE.encryptionExamples.map((ex) => (
                  <p key={ex.original}>{ex.original}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 text-center">
              <div className="flex items-center gap-2 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-3 text-cyan-200">
                <Lock className="h-5 w-5 text-emerald-400" />
                <span dir="ltr" className="font-mono text-base font-extrabold">
                  {CHAPTER_FIVE.diagramLabels.keyBadge}
                </span>
              </div>
              <p className="text-xs text-slate-300">{CHAPTER_FIVE.diagramLabels.shiftCaption}</p>
              <p
                dir="ltr"
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs font-bold text-emerald-300"
              >
                {CHAPTER_FIVE.diagramLabels.mappingNote}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/30 p-4 text-center">
              <p className="text-xs font-bold text-emerald-300">
                {CHAPTER_FIVE.diagramLabels.encryptedHeader}
              </p>
              <div
                dir="ltr"
                className="mt-3 space-y-1 font-mono text-xl font-extrabold text-emerald-300"
              >
                {CHAPTER_FIVE.encryptionExamples.map((ex) => (
                  <p key={ex.encrypted}>{ex.encrypted}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Encrypted vs Unencrypted Fields (Pages 17-18) */}
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/65 p-6">
          <h3 className="text-lg font-bold text-cyan-300">
            {CHAPTER_FIVE.fieldsSectionTitle}
          </h3>
          <p className="mt-1 text-sm text-slate-300">{CHAPTER_FIVE.fieldsSectionIntro}</p>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-300">
                <Lock className="h-4 w-4" />
                <h4 className="font-bold">{CHAPTER_FIVE.encryptedFieldsHeading}</h4>
              </div>
              <div dir="ltr" className="flex flex-wrap gap-2">
                {CHAPTER_FIVE.encryptedFields.map((field) => (
                  <span
                    key={field}
                    className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 font-mono text-sm font-bold text-emerald-200"
                  >
                    {field}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-950/15 p-5">
              <div className="mb-3 flex items-center gap-2 text-amber-300">
                <Unlock className="h-4 w-4" />
                <h4 className="font-bold">{CHAPTER_FIVE.unencryptedFieldsHeading}</h4>
              </div>
              <div dir="ltr" className="flex flex-wrap gap-2">
                {CHAPTER_FIVE.unencryptedFields.map((field) => (
                  <span
                    key={field}
                    className="rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 font-mono text-sm font-bold text-amber-200"
                  >
                    {field}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {CHAPTER_FIVE.unencryptedReason}
              </p>
            </div>
          </div>
        </div>

        {/* Protection Flow Steps & Before/After Table (Pages 18-19) */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5">
            <h3 className="mb-4 text-lg font-bold text-cyan-300">
              {CHAPTER_FIVE.stepsTitle}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {CHAPTER_FIVE.stepsFlow.map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-xl border border-cyan-500/30 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-100 sm:text-sm">
                    {step}
                  </span>
                  {idx < CHAPTER_FIVE.stepsFlow.length - 1 && (
                    <ArrowRight className="h-4 w-4 rotate-180 text-emerald-400" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5">
            <h3 className="text-lg font-bold text-cyan-300">
              {CHAPTER_FIVE.dbProtectionTitle}
            </h3>
            <div className="mt-2 space-y-2 text-sm text-slate-300">
              {CHAPTER_FIVE.dbProtectionParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <p className="mt-4 text-sm font-bold text-emerald-300">
              {CHAPTER_FIVE.beforeAfterHeading}
            </p>
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-800">
              <table className="w-full text-sm">
                <thead className="bg-slate-950 text-cyan-300">
                  <tr>
                    <th className="px-3 py-2 text-right">نوع البيانات</th>
                    <th className="px-3 py-2 text-center">قبل التشفير</th>
                    <th className="px-3 py-2 text-center">بعد التشفير</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 bg-slate-950/40">
                  {CHAPTER_FIVE.beforeAfterRows.map((row) => (
                    <tr key={row.dataType}>
                      <td className="px-3 py-2 font-semibold text-slate-200">{row.dataType}</td>
                      <td dir="ltr" className="px-3 py-2 text-center font-mono text-amber-300">
                        {row.before}
                      </td>
                      <td
                        dir="ltr"
                        className={`px-3 py-2 text-center font-mono font-bold ${
                          row.isEncrypted ? 'text-emerald-300' : 'text-slate-400'
                        }`}
                      >
                        {row.after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Decryption & Risk Management (Pages 19-20) */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-cyan-500/25 bg-slate-900/65 p-5">
            <h3 className="text-lg font-bold text-cyan-300">
              {CHAPTER_FIVE.decryptionTitle}
            </h3>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200 sm:text-base">
              {CHAPTER_FIVE.decryptionParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-500/30 bg-slate-950 px-4 py-3">
              <span className="text-sm font-bold text-slate-300">
                {CHAPTER_FIVE.decryptionExampleLabel}
              </span>
              <span dir="ltr" className="font-mono text-base font-extrabold text-cyan-300">
                {CHAPTER_FIVE.decryptionExampleValue}
              </span>
            </div>
            <p className="mt-3 text-xs font-medium text-amber-300 sm:text-sm">
              {CHAPTER_FIVE.decryptionWrongKeyNote}
            </p>
          </div>

          <div className="rounded-2xl border border-rose-500/30 bg-rose-950/15 p-5">
            <div className="flex items-center gap-2 text-rose-300">
              <AlertOctagon className="h-5 w-5" />
              <h3 className="text-lg font-bold">{CHAPTER_FIVE.riskManagementTitle}</h3>
            </div>
            <p className="mt-2 text-sm text-slate-300">{CHAPTER_FIVE.riskManagementIntro}</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {CHAPTER_FIVE.risks.map((risk) => (
                <li
                  key={risk}
                  className="rounded-xl border border-rose-500/25 bg-slate-950/70 px-3.5 py-2.5"
                >
                  {risk}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Conclusion (Page 21) */}
        <div
          id="conclusion"
          className="mt-8 rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-slate-900/90 to-emerald-950/30 p-6"
        >
          <div className="mb-4 flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="h-5 w-5" />
            <h3 className="text-xl font-extrabold">{CHAPTER_FIVE.conclusionTitle}</h3>
          </div>
          <div className="space-y-3 text-base leading-relaxed text-slate-200">
            {CHAPTER_FIVE.conclusionParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
