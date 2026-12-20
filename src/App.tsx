import { useCallback, useEffect, useState } from 'react';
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

function getInitialIntroPhase(): IntroPhase {
  if (typeof window === 'undefined') return 'done';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'done';
  }
  if (window.scrollY > 80) return 'done';
  const hash = window.location.hash;
  if (hash && hash !== '#home') return 'done';
  return 'hold';
}

export function App() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>(getInitialIntroPhase);

  useGroovyMotion(introPhase === 'done');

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

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
          <ChallengeSection />
          <EvaluationSection />
          <PrizesSection />
          <ScheduleSection />
          <EditionsSection />
          <FaqSection />
        </main>

        <FooterSection />
      </div>
    </div>
  );
}

export default App;
