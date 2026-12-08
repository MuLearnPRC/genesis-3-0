import { useCallback, useEffect, useState } from 'react';
import { CustomKoiCursor } from './components/CustomKoiCursor';
import { Navbar } from './components/Navbar';
import { GlobalScrollStage3D } from './components/GlobalScrollStage3D';
import { FirstLoadIntro, type IntroPhase } from './components/FirstLoadIntro';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TracksSection } from './components/TracksSection';
import { ScheduleSection } from './components/ScheduleSection';
import { HongbaoSwag } from './components/HongbaoSwag';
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
  const [nightShift, setNightShift] = useState(false);
  const [introPhase, setIntroPhase] = useState<IntroPhase>(getInitialIntroPhase);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-lighting',
      nightShift ? 'night-shift' : 'courtyard'
    );
  }, [nightShift]);

  useEffect(() => {
    document.documentElement.setAttribute('data-intro', introPhase);
  }, [introPhase]);

  useEffect(() => {
    if (introPhase !== 'hold') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [introPhase]);

  const handleStartTransform = useCallback(() => {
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

      <Navbar
        nightShift={nightShift}
        onToggleNightShift={() => setNightShift((prev) => !prev)}
        onReplayIntro={handleReplayIntro}
      />

      <main>
        <HeroSection nightShift={nightShift} />
        <AboutSection />
        <TracksSection />
        <ScheduleSection />
        <HongbaoSwag />
        <RegistrationSection />
      </main>

      <FooterSection />
    </div>
  );
}

export default App;
