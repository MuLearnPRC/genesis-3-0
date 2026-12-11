import { useCallback, useEffect, useState } from 'react';
import { CustomKoiCursor } from './components/CustomKoiCursor';
import { Navbar } from './components/Navbar';
import { GlobalScrollStage3D } from './components/GlobalScrollStage3D';
import { FirstLoadIntro, type IntroPhase } from './components/FirstLoadIntro';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TracksSection } from './components/TracksSection';
import { ScheduleSection } from './components/ScheduleSection';
import { RegistrationSection } from './components/RegistrationSection';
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
      <CustomKoiCursor />

      {introPhase !== 'done' && (
        <FirstLoadIntro
          phase={introPhase}
          onStartTransform={handleStartTransform}
          onStartSettle={handleStartSettle}
          onComplete={handleComplete}
          onSkip={handleSkip}
        />
      )}

      <GlobalScrollStage3D />

      <Navbar onReplayIntro={handleReplayIntro} />

      <main>
        <HeroSection />
        <AboutSection />
        <TracksSection />
        <ScheduleSection />
        <RegistrationSection />
      </main>

      <FooterSection />
    </div>
  );
}

export default App;
