import { useCallback, useEffect, useState } from 'react';
import { EVENT_CONFIG, isEarlyBirdActive } from './config/event';
import { PaperTexture } from './components/retro/PaperTexture';
import { ScrollProgressRibbon } from './components/retro/GroovyMotifs';
import { useGroovyMotion } from './components/retro/useGroovyMotion';
import { FirstLoadIntro, type IntroPhase } from './components/FirstLoadIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ChallengeSection } from './components/ChallengeSection';
import { EvaluationSection } from './components/EvaluationSection';
import { PrizesSection } from './components/PrizesSection';
import { ScheduleSection } from './components/ScheduleSection';
import { EditionsSection } from './components/EditionsSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { NotFoundPage } from './pages/NotFoundPage';
import { LegalPage, type LegalSlug } from './pages/LegalPage';

const LEGAL_SLUGS = new Set<string>(['code-of-conduct', 'terms', 'refund-policy']);

function normalizePathname(raw: string): string {
  const trimmed = raw.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function getRouteState(pathname: string): { kind: 'home' } | { kind: 'legal'; slug: LegalSlug } | { kind: 'notfound' } {
  const clean = normalizePathname(pathname);
  if (clean === '/' || clean === '/index.html') return { kind: 'home' };
  const slug = clean.slice(1);
  if (LEGAL_SLUGS.has(slug)) return { kind: 'legal', slug: slug as LegalSlug };
  return { kind: 'notfound' };
}

function getInitialIntroPhase(): IntroPhase {
  if (typeof window === 'undefined') return 'done';
  if (getRouteState(window.location.pathname).kind !== 'home') return 'done';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'done';
  }
  if (window.scrollY > 80) return 'done';
  const hash = window.location.hash;
  if (hash && hash !== '#home') return 'done';
  return 'hold';
}

const HOME_TITLE = 'GENESIS 3.0 | Two Challenges. Two Phases. One Stage to Innovate.';

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window === 'undefined' ? '/' : window.location.pathname
  );
  const route = getRouteState(pathname);
  const [introPhase, setIntroPhase] = useState<IntroPhase>(getInitialIntroPhase);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const earlyBird = isEarlyBirdActive(nowMs);

  useGroovyMotion(route.kind === 'home' && introPhase === 'done');

  useEffect(() => {
    const start = new Date(EVENT_CONFIG.earlyBirdStartIso).getTime();
    const end = new Date(EVENT_CONFIG.earlyBirdEndIso).getTime();
    const nextBoundary = nowMs < start ? start : nowMs <= end ? end + 1000 : null;
    if (nextBoundary === null) return;
    // Clamp to 32-bit signed max (~24.8 days) so setTimeout never overflows
    const delay = Math.min(Math.max(0, nextBoundary - nowMs), 2_147_483_647);
    const id = window.setTimeout(() => setNowMs(Date.now()), delay);
    return () => window.clearTimeout(id);
  }, [nowMs]);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route.kind === 'home') {
      document.title = HOME_TITLE;
    }
  }, [route.kind]);

  const navigate = useCallback((nextPath: string) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    setIntroPhase('done');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-intro', introPhase);
  }, [introPhase]);

  useEffect(() => {
    if (introPhase !== 'hold') return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (window.scrollY !== 0) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    const lockScroll = () => {
      if (window.scrollY !== 0) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    const preventWheel = (e: WheelEvent) => {
      e.preventDefault();
    };
    window.addEventListener('scroll', lockScroll, { passive: true });
    window.addEventListener('wheel', preventWheel, { passive: false });
    return () => {
      window.removeEventListener('scroll', lockScroll);
      window.removeEventListener('wheel', preventWheel);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [introPhase]);

  useEffect(() => {
    if (route.kind !== 'home') return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.groovy-reveal'));
    if (els.length === 0) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );

    const vh = window.innerHeight || document.documentElement.clientHeight;
    for (const el of els) {
      if (el.getBoundingClientRect().top <= vh) {
        el.classList.add('is-in');
      } else {
        observer.observe(el);
      }
    }
    return () => observer.disconnect();
  }, [route.kind]);

  const handleStartTransform = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIntroPhase('transforming');
  }, []);

  const handleStartSettle = useCallback(() => {
    setIntroPhase('settling');
  }, []);

  const handleComplete = useCallback(() => {
    setIntroPhase('done');
  }, []);

  const handleSkip = useCallback(() => {
    setIntroPhase('done');
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIntroPhase('hold');
  }, []);

  if (route.kind === 'legal') {
    return (
      <div className="app-shell">
        <PaperTexture opacity={0.045} />
        <LegalPage slug={route.slug} onNavigate={navigate} />
      </div>
    );
  }

  if (route.kind === 'notfound') {
    return (
      <div className="app-shell">
        <PaperTexture opacity={0.045} />
        <NotFoundPage pathname={pathname} onNavigateHome={() => navigate('/')} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <PaperTexture opacity={0.045} />
      <ScrollProgressRibbon />

      {introPhase !== 'done' && (
        <FirstLoadIntro
          phase={introPhase}
          onStartTransform={handleStartTransform}
          onStartSettle={handleStartSettle}
          onComplete={handleComplete}
          onSkip={handleSkip}
        />
      )}

      <div inert={introPhase !== 'done' || undefined}>
        <Navbar onReplayIntro={handleReplayIntro} />

        <main>
          <HeroSection />
          <AboutSection />
          <ChallengeSection earlyBird={earlyBird} />
          <PrizesSection earlyBird={earlyBird} />
          <ScheduleSection />
          <EvaluationSection />
          <EditionsSection />
          <FaqSection earlyBird={earlyBird} />
        </main>

        <FooterSection onNavigate={navigate} />
      </div>
    </div>
  );
}

export default App;
