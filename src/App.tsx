import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2, Minimize2, ShieldCheck } from 'lucide-react';
import BottomSlides from './components/BottomSlides';
import CisLogoBadge from './components/CisLogoBadge';
import CreditsFooter from './components/CreditsFooter';
import FlashIntro from './components/FlashIntro';
import InteractiveERD from './components/InteractiveERD';
import SlideNavigator, { type SectionNavItem } from './components/SlideNavigator';
import TopSlides from './components/TopSlides';
import { COVER_DATA } from './data/presentationData';

gsap.registerPlugin(ScrollTrigger);

const NAV_SECTIONS: SectionNavItem[] = [
  { id: 'slide-01', badge: '01', label: 'نظام تشفير بيانات المطعم' },
  { id: 'slide-02', badge: '02', label: 'رحلة البيانات' },
  { id: 'slide-03', badge: '03', label: 'ERD العلاقات' },
  { id: 'slide-04', badge: '04', label: 'Database Schema' },
  { id: 'slide-05', badge: '05', label: 'البيانات قبل التشفير' },
  { id: 'slide-06', badge: '06', label: 'الحقول المشفرة' },
  { id: 'slide-07', badge: '07', label: 'خوارزمية Caesar' },
  { id: 'slide-08', badge: '08', label: 'تجربة مباشرة' },
  { id: 'slide-09', badge: '09', label: 'إدخال عميل حي' },
  { id: 'slide-10', badge: '10', label: 'قاعدة البيانات المشفرة' },
  { id: 'slide-11', badge: '11', label: 'فك التشفير HTML' },
  { id: 'slide-12', badge: '12', label: 'النتائج والمخاطر' },
  { id: 'credits', badge: '13', label: 'فريق العمل' },
];

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeId, setActiveId] = useState<string>('slide-01');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridBgRef = useRef<HTMLDivElement>(null);

  const jumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
  }, []);

  const stepSection = useCallback(
    (direction: -1 | 1) => {
      const currentIdx = NAV_SECTIONS.findIndex((s) => s.id === activeId);
      const safeIdx = currentIdx === -1 ? 0 : currentIdx;
      const nextIdx = Math.max(0, Math.min(NAV_SECTIONS.length - 1, safeIdx + direction));
      jumpToSection(NAV_SECTIONS[nextIdx].id);
    },
    [activeId, jumpToSection]
  );

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } else {
        await document.documentElement.requestFullscreen?.();
        setIsFullscreen(true);
      }
    } catch {
      // Fullscreen may be blocked by environment policy
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard ArrowUp / ArrowDown slide navigation
  useEffect(() => {
    if (!hasEntered) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        stepSection(1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        stepSection(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasEntered, stepSection]);

  // GSAP 3D Perspective ScrollTrigger Storytelling
  useEffect(() => {
    if (!hasEntered) return;

    const ctx = gsap.context(() => {
      if (gridBgRef.current) {
        gsap.to(gridBgRef.current, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
          },
        });
      }

      const cards = gsap.utils.toArray<HTMLElement>('[data-scene="3d-card"]');
      cards.forEach((card, index) => {
        if (index === 0) {
          gsap.fromTo(
            card,
            { opacity: 0, y: 28, rotateX: 5, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'transform',
            }
          );
          return;
        }

        gsap.fromTo(
          card,
          { opacity: 0.25, y: 40, rotateX: 7, z: -60, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            z: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              end: 'top 42%',
              scrub: 0.55,
            },
          }
        );
      });
    }, stageRef);

    return () => ctx.revert();
  }, [hasEntered]);

  // Active section tracking for SlideNavigator
  useEffect(() => {
    if (!hasEntered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [hasEntered]);

  const activeIdx = Math.max(
    0,
    NAV_SECTIONS.findIndex((s) => s.id === activeId)
  );
  const progressPct = ((activeIdx + 1) / NAV_SECTIONS.length) * 100;

  return (
    <div className="relative min-h-screen bg-[#050811] text-slate-100">
      {!hasEntered && <FlashIntro onEnter={() => setHasEntered(true)} />}

      {/* Fixed parallax cyber-grid backdrop */}
      <div
        ref={gridBgRef}
        className="cyber-grid-bg cyber-radial-glow pointer-events-none fixed inset-0 -z-0 h-[120vh]"
      />

      {/* Sticky Header + Progress Bar */}
      <header className="sticky top-0 z-30 border-b border-cyan-500/20 bg-[#050811]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <CisLogoBadge size="sm" />
            <div className="hidden sm:block">
              <p className="font-mono text-xs font-bold text-cyan-300">
                {COVER_DATA.labBrand}
              </p>
              <p dir="rtl" className="text-[11px] text-slate-400">
                {COVER_DATA.labSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {activeIdx + 1} / {NAV_SECTIONS.length}
              </span>
            </span>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-cyan-400"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5 text-cyan-300" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5 text-cyan-300" />
              )}
              <span dir="rtl">ملء الشاشة</span>
            </button>

            <button
              type="button"
              onClick={() => setHasEntered(false)}
              className="cursor-pointer rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/20"
            >
              Cover Intro
            </button>
          </div>
        </div>

        {/* Live Slide Progress Bar */}
        <div className="h-1 w-full bg-slate-900">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Floating Slide Navigator */}
      {hasEntered && (
        <SlideNavigator
          sections={NAV_SECTIONS}
          activeId={activeId}
          onJump={jumpToSection}
          onStep={stepSection}
        />
      )}

      {/* 3D Perspective Scrolling Stage */}
      <main
        ref={stageRef}
        className="perspective-stage relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14 xl:pl-24"
      >
        <div className="preserve-3d space-y-16">
          <TopSlides />
          <InteractiveERD />
          <BottomSlides />
          <CreditsFooter />
        </div>
      </main>
    </div>
  );
}
