import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck } from 'lucide-react';
import CisLogoBadge from './components/CisLogoBadge';
import ContentSections from './components/ContentSections';
import CreditsFooter from './components/CreditsFooter';
import FlashIntro from './components/FlashIntro';
import HeroSection from './components/HeroSection';
import InteractiveERD from './components/InteractiveERD';
import SlideNavigator, { type SectionNavItem } from './components/SlideNavigator';

gsap.registerPlugin(ScrollTrigger);

const NAV_SECTIONS: SectionNavItem[] = [
  { id: 'cover', badge: '01', label: 'الغلاف الأكاديمي' },
  { id: 'toc', badge: '02', label: 'المحتوى' },
  { id: 'chapter-1', badge: '03', label: 'الفصل الأول: المقدمه' },
  { id: 'chapter-2', badge: '04', label: 'الفصل التانى: التحليل' },
  { id: 'interactive-erd', badge: '05', label: 'الفصل الثالث: ERD' },
  { id: 'chapter-4', badge: '06', label: 'الفصل الرابع: SQL' },
  { id: 'chapter-5', badge: '07', label: 'الفصل الخامس: الحمايه' },
  { id: 'credits', badge: '08', label: 'فريق العمل' },
];

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeId, setActiveId] = useState<string>('cover');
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

  // Keyboard ArrowUp / ArrowDown slide navigation once inside presentation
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

  return (
    <div className="relative min-h-screen bg-[#050811] text-slate-100">
      {!hasEntered && <FlashIntro onEnter={() => setHasEntered(true)} />}

      {/* Fixed parallax cyber-grid backdrop */}
      <div
        ref={gridBgRef}
        className="cyber-grid-bg cyber-radial-glow pointer-events-none fixed inset-0 -z-0 h-[120vh]"
      />

      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-30 border-b border-cyan-500/20 bg-[#050811]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <CisLogoBadge size="sm" />
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-cyan-300">
                SQL Database Encryption for a Restaurant ERD
              </p>
              <p dir="rtl" className="text-[11px] text-slate-400">
                التشفير وأمن المعلومات — عرض تفاعلي ثلاثي الأبعاد
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>↑ / ↓ Slide Nav</span>
            </span>
            <button
              type="button"
              onClick={() => setHasEntered(false)}
              className="cursor-pointer rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/20"
            >
              Cover Intro
            </button>
          </div>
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
          <HeroSection onJumpSection={jumpToSection} />
          <InteractiveERD />
          <ContentSections />
          <CreditsFooter />
        </div>
      </main>
    </div>
  );
}
