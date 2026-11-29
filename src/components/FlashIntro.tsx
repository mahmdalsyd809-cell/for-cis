import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Lock, ShieldCheck, Terminal, Users } from 'lucide-react';
import { COVER_DATA } from '../data/presentationData';
import CisLogoBadge from './CisLogoBadge';

interface FlashIntroProps {
  onEnter: () => void;
}

/**
 * Full-screen "Flash Enter" cybersecurity intro sequence with static CIS logo,
 * verbatim cover metadata, and keyboard (Enter / Space) entry transition.
 */
export default function FlashIntro({ onEnter }: FlashIntroProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const greetingRef = useRef<HTMLDivElement>(null);
  const flashScreenRef = useRef<HTMLDivElement>(null);
  const flashBarRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'greeting' | 'cover'>('greeting');
  const [isLeaving, setIsLeaving] = useState(false);

  // Phase 1: "مرحبا بكم بي بحثنا" Greeting -> transitions to Phase 2 (Flash + Cover)
  useEffect(() => {
    if (phase !== 'greeting') return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setPhase('cover'),
      });

      tl.fromTo(
        greetingRef.current,
        { opacity: 0, y: 22, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out' }
      )
        .to(greetingRef.current, { opacity: 1, duration: 1.4 })
        .to(greetingRef.current, {
          opacity: 0,
          scale: 1.04,
          duration: 0.35,
          ease: 'power2.in',
        });
    }, overlayRef);

    return () => ctx.revert();
  }, [phase]);

  // Phase 2: Cyber Flash Sweep + Pulse revealing the Cover Card
  useEffect(() => {
    if (phase !== 'cover') return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        flashScreenRef.current,
        { opacity: 0 },
        { opacity: 0.85, duration: 0.14, ease: 'power2.out' }
      )
        .to(flashScreenRef.current, {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
        })
        .fromTo(
          flashBarRef.current,
          { scaleX: 0, opacity: 1 },
          { scaleX: 1, opacity: 0, duration: 0.55, ease: 'power3.out' },
          0
        )
        .fromTo(
          cardRef.current,
          { opacity: 0, y: 26, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' },
          0.18
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [phase]);

  const skipGreetingToFlash = () => {
    if (phase !== 'greeting') return;
    setPhase('cover');
  };

  const triggerEnter = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    gsap.to(overlayRef.current, {
      scale: 1.08,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.inOut',
      onComplete: onEnter,
    });
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (phase === 'greeting') {
          skipGreetingToFlash();
        } else {
          triggerEnter();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, isLeaving]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#050811] px-4 py-8"
    >
      {/* Cyber-grid & radial glow backdrop */}
      <div className="cyber-grid-bg cyber-radial-glow pointer-events-none fixed inset-0" />
      <div className="scanline-sweep pointer-events-none fixed inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent" />

      {/* Full-screen cybersecurity flash pulse */}
      <div
        ref={flashScreenRef}
        className="pointer-events-none fixed inset-0 z-20 bg-gradient-to-r from-cyan-400/35 via-white/40 to-emerald-400/35 opacity-0"
      />

      {/* Horizontal security flash bar */}
      <div
        ref={flashBarRef}
        className="pointer-events-none fixed inset-x-0 top-1/2 z-30 h-1.5 origin-left -translate-y-1/2 bg-gradient-to-r from-cyan-400 via-white to-emerald-400 opacity-0 shadow-[0_0_50px_rgba(6,182,212,0.95)]"
      />

      {/* Stage 1: Greeting Screen ("مرحبا بكم بي بحثنا") */}
      <div
        ref={greetingRef}
        onClick={skipGreetingToFlash}
        className={`glass-panel relative z-10 flex w-full max-w-3xl cursor-pointer flex-col items-center rounded-3xl px-8 py-14 text-center ${
          phase === 'cover' ? 'hidden' : ''
        }`}
      >
        <CisLogoBadge size="md" />

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-widest text-cyan-300">
          <ShieldCheck className="h-4 w-4 animate-pulse text-emerald-400" />
          <span>ENTERPRISE CYBERSECURITY PRESENTATION</span>
        </div>

        <h1
          dir="rtl"
          className="mt-6 bg-gradient-to-r from-cyan-300 via-white to-emerald-300 bg-clip-text text-4xl font-extrabold leading-tight text-transparent sm:text-6xl"
        >
          مرحبا بكم بي بحثنا
        </h1>

        <p dir="rtl" className="mt-4 text-base font-medium text-slate-300 sm:text-lg">
          {COVER_DATA.projectTitle} — {COVER_DATA.institute}
        </p>

        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-full origin-left animate-pulse bg-gradient-to-r from-cyan-400 to-emerald-400" />
        </div>
      </div>

      {/* Stage 2: Main Flash Cover Card */}
      <div
        ref={cardRef}
        className={`glass-panel relative z-10 w-full max-w-5xl rounded-3xl p-6 opacity-0 sm:p-10 ${
          phase === 'greeting' ? 'hidden' : ''
        }`}
      >
        {/* Top Academic Header */}
        <div className="flex flex-col items-center justify-between gap-5 border-b border-cyan-500/20 pb-6 md:flex-row">
          <CisLogoBadge size="lg" />

          <div dir="rtl" className="text-center md:text-right">
            <p className="text-lg font-bold tracking-wide text-cyan-300 sm:text-xl">
              {COVER_DATA.institute}
            </p>
            <p className="mt-1 text-base font-medium text-slate-300">
              {COVER_DATA.department}
            </p>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5 animate-pulse" />
              <span dir="ltr">SQL Database Encryption for a Restaurant ERD</span>
            </div>
          </div>
        </div>

        {/* Bilingual Greeting Banner */}
        <div className="mt-6 rounded-2xl border border-cyan-400/25 bg-slate-900/70 p-5 text-center">
          <p dir="ltr" className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
            {COVER_DATA.greetingEnglish}
          </p>
          <p dir="rtl" className="mt-2 text-xl font-bold text-white sm:text-2xl">
            {COVER_DATA.greetingArabic}
          </p>
          <div dir="rtl" className="mt-4 space-y-1">
            <p className="text-sm font-medium text-slate-400">{COVER_DATA.projectLabel}</p>
            <h1 className="bg-gradient-to-r from-cyan-300 via-white to-emerald-300 bg-clip-text text-2xl font-extrabold text-transparent sm:text-4xl">
              {COVER_DATA.projectTitle}
            </h1>
          </div>
        </div>

        {/* Supervisor & Student Team Grid */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {/* Supervisor Card */}
          <div
            dir="rtl"
            className="flex flex-col justify-between rounded-2xl border border-emerald-500/25 bg-slate-900/60 p-5"
          >
            <div>
              <div className="flex items-center gap-2 text-emerald-400">
                <Lock className="h-4 w-4 animate-pulse" />
                <span className="text-sm font-bold">{COVER_DATA.supervisorHeading}</span>
              </div>
              <p className="mt-3 text-xl font-extrabold text-white">
                {COVER_DATA.supervisorName}
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/70 px-3 py-2 text-xs text-slate-400">
              <Terminal className="h-4 w-4 text-cyan-400" />
              <span dir="ltr">AES-Free Educational Demo: Caesar Shift (+3)</span>
            </div>
          </div>

          {/* Students List */}
          <div
            dir="rtl"
            className="rounded-2xl border border-cyan-500/20 bg-slate-900/60 p-5 lg:col-span-2"
          >
            <div className="mb-3 flex items-center gap-2 text-cyan-300">
              <Users className="h-4 w-4" />
              <h2 className="text-sm font-bold">{COVER_DATA.studentsHeading}</h2>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {COVER_DATA.students.map((student) => (
                <div
                  key={student.code}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 transition hover:border-cyan-400/40"
                >
                  <span className="text-sm font-semibold text-slate-100">
                    {student.number}- {student.name}
                  </span>
                  <span
                    dir="ltr"
                    className="shrink-0 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-300"
                  >
                    {student.code}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enter Presentation CTA */}
        <div className="mt-7 flex flex-col items-center justify-center gap-3">
          <button
            type="button"
            onClick={triggerEnter}
            className="group relative inline-flex cursor-pointer items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-8 py-4 text-base font-bold text-slate-950 shadow-[0_0_30px_rgba(6,182,212,0.45)] transition duration-200 hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(16,185,129,0.6)] active:scale-[0.99]"
          >
            <span>Enter Presentation</span>
            <span className="text-slate-900/80">|</span>
            <span dir="rtl">دخول العرض التقديمي</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <p className="text-xs text-slate-400">
            Press <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-cyan-300">Enter</kbd> or{' '}
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-cyan-300">Space</kbd> to launch
          </p>
        </div>
      </div>
    </div>
  );
}
