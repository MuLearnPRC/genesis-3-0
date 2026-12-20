import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { MuLearnMark } from './retro/MuLearnMark';
import { RetroPanel } from './retro/RetroPanel';
import { RetroButton } from './retro/RetroUI';
import { GroovyFlower, SparkleStar4, type MotifTone } from './retro/GroovyMotifs';
import './FirstLoadIntro.css';

export type IntroPhase = 'hold' | 'transforming' | 'settling' | 'done';
export type IntroTheme = 'midnight' | 'vintage-paper' | 'pastel-sorbet';

const INTRO_THEMES: readonly IntroTheme[] = ['midnight', 'vintage-paper', 'pastel-sorbet'];
const INTRO_THEME_KEY = 'genesis-intro-theme-idx';

interface ThemeAssets {
  muLearnTone: 'white' | 'ink';
  leftFlower: [MotifTone, MotifTone];
  rightFlower: [MotifTone, MotifTone];
  sparkTone: MotifTone;
  popColors: string[];
}

const THEME_ASSETS: Record<IntroTheme, ThemeAssets> = {
  midnight: {
    muLearnTone: 'white',
    leftFlower: ['yellow', 'pink'],
    rightFlower: ['sky', 'yellow'],
    sparkTone: 'cream',
    popColors: ['#73B9EE', '#F6D87B', '#F25C05', '#FDF3D1', '#F47C91'],
  },
  'vintage-paper': {
    muLearnTone: 'ink',
    leftFlower: ['orange', 'yellow'],
    rightFlower: ['sky', 'yellow'],
    sparkTone: 'yellow',
    popColors: ['#F25C05', '#F6D87B', '#73B9EE', '#FAF0D7', '#181512'],
  },
  'pastel-sorbet': {
    muLearnTone: 'white',
    leftFlower: ['yellow', 'pink'],
    rightFlower: ['sky', 'yellow'],
    sparkTone: 'cream',
    popColors: ['#B8A3D8', '#F79D7E', '#F9E49B', '#A4CBB4', '#8FB8F0'],
  },
};

function pickNextIntroTheme(): IntroTheme {
  if (typeof window === 'undefined') return INTRO_THEMES[0];
  try {
    const raw = window.localStorage.getItem(INTRO_THEME_KEY);
    const prevIdx = raw === null ? -1 : Number.parseInt(raw, 10);
    const nextIdx = Number.isNaN(prevIdx) ? 0 : (prevIdx + 1) % INTRO_THEMES.length;
    window.localStorage.setItem(INTRO_THEME_KEY, String(nextIdx));
    return INTRO_THEMES[nextIdx];
  } catch {
    try {
      const raw = window.sessionStorage.getItem(INTRO_THEME_KEY);
      const prevIdx = raw === null ? -1 : Number.parseInt(raw, 10);
      const nextIdx = Number.isNaN(prevIdx) ? 0 : (prevIdx + 1) % INTRO_THEMES.length;
      window.sessionStorage.setItem(INTRO_THEME_KEY, String(nextIdx));
      return INTRO_THEMES[nextIdx];
    } catch {
      return INTRO_THEMES[0];
    }
  }
}

interface FirstLoadIntroProps {
  phase: IntroPhase;
  onStartTransform: () => void;
  onStartSettle: () => void;
  onComplete: () => void;
  onSkip: () => void;
}

interface BurstPop {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rot: number;
}

export const FirstLoadIntro: React.FC<FirstLoadIntroProps> = ({
  phase,
  onStartTransform,
  onStartSettle,
  onComplete,
  onSkip,
}) => {
  const [theme] = useState<IntroTheme>(() => pickNextIntroTheme());
  const assets = THEME_ASSETS[theme];
  const [pops, setPops] = useState<BurstPop[]>([]);
  const popTimersRef = useRef<number[]>([]);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timers = popTimersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Move focus inside the modal dialog immediately when opened (fixes replay + Enter)
  useEffect(() => {
    if (phase !== 'hold') return;
    dialogRef.current?.focus({ preventScroll: true });
  }, [phase]);

  const handleEnter = useCallback(() => {
    if (phase !== 'hold') return;
    onStartTransform();
  }, [phase, onStartTransform]);

  useEffect(() => {
    if (phase === 'transforming') {
      const t = window.setTimeout(onStartSettle, 200);
      return () => window.clearTimeout(t);
    }
    if (phase === 'settling') {
      const t = window.setTimeout(onComplete, 560);
      return () => window.clearTimeout(t);
    }
  }, [phase, onStartSettle, onComplete]);

  useEffect(() => {
    if (phase !== 'hold') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onSkip();
      } else if (e.key === 'Enter' || e.key === ' ') {
        const el = e.target as HTMLElement | null;
        if (el?.closest('.intro-overlay') && (el.tagName === 'BUTTON' || el.tagName === 'A')) {
          return;
        }
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, onSkip, handleEnter]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (phase !== 'hold') return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    const id = Date.now() + Math.random();
    const pop: BurstPop = {
      id,
      x: e.clientX,
      y: e.clientY,
      color: assets.popColors[Math.floor(Math.random() * assets.popColors.length)],
      size: 46 + Math.random() * 34,
      rot: Math.floor(Math.random() * 60) - 30,
    };
    setPops((prev) => [...prev.slice(-9), pop]);
    const tid = window.setTimeout(() => {
      setPops((prev) => prev.filter((item) => item.id !== id));
    }, 680);
    popTimersRef.current.push(tid);
  };

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      data-theme={theme}
      className={`intro-overlay intro-screen is-${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label="GENESIS 3.0 Poster Opening"
      onClick={handleBackdropClick}
    >
      <GroovyBackground variant="hero" className="intro-bg">
        {/* Top bar matching reference poster μLearn PRC */}
        <div className="intro-topbar">
          <MuLearnMark tone={assets.muLearnTone} />
        </div>

        {/* Center poster stack */}
        <div className="intro-stage">
          <div className="groovy-sticker-pos hide-mobile intro-deco-flower">
            <GroovyFlower
              petalTone={assets.leftFlower[0]}
              centerTone={assets.leftFlower[1]}
              size={82}
              spin
            />
          </div>
          <div className="groovy-sticker-pos hide-mobile intro-deco-flower-r">
            <GroovyFlower
              petalTone={assets.rightFlower[0]}
              centerTone={assets.rightFlower[1]}
              size={68}
              spin
            />
          </div>
          <div className="groovy-sticker-pos hide-mobile intro-deco-spark">
            <SparkleStar4 tone={assets.sparkTone} size={42} />
          </div>
          <div className="intro-brand-stack">
            <GenesisWordmark showBurst showMeshInside />
            <p className="descriptor-type intro-descriptor">
              {EVENT_CONFIG.posterSubtitle}
            </p>
          </div>

          <RetroPanel
            tabText="Heads Up!"
            showOrnaments
            className="intro-panel"
            innerClassName="intro-panel-inner"
          >
            <h2 className="poster-headline-blue intro-headline">Let&apos;s Groove!</h2>
            <p className="intro-sub">
              {EVENT_CONFIG.tagline} · {EVENT_CONFIG.phase1Short} &amp; {EVENT_CONFIG.phase2Short} · {EVENT_CONFIG.venueName}
            </p>
            <div className="intro-actions">
              <RetroButton
                type="button"
                tone="orange"
                size="lg"
                onClick={handleEnter}
                className="intro-enter-btn"
              >
                <Sparkles size={18} strokeWidth={2.8} aria-hidden="true" />
                <span>Enter GENESIS 3.0</span>
                <ArrowRight size={18} strokeWidth={2.8} aria-hidden="true" />
              </RetroButton>
            </div>
            <p className="intro-hint mono-data">
              Tap anywhere to pop stickers · Organised by{' '}
              <span className="preserve-case">{EVENT_CONFIG.organizers}</span>
            </p>
          </RetroPanel>
        </div>

        {/* Retro comic starburst pops on backdrop click */}
        <div className="intro-pops-layer" aria-hidden="true">
          {pops.map((p) => (
            <svg
              key={p.id}
              className="intro-pop-star"
              viewBox="0 0 80 80"
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size,
                ['--pop-rot' as string]: `${p.rot}deg`,
              }}
            >
              <path
                d="M40 3 L48 24 L69 14 L58 34 L77 44 L55 50 L62 72 L42 58 L26 74 L27 52 L5 46 L25 35 L16 14 L34 25 Z"
                fill={p.color}
                stroke="#090909"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>
      </GroovyBackground>

      {/* Bold organic curved apron trailing the upward stage-curtain peel */}
      <svg
        className="intro-curtain-edge"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M -10 -10 L 1450 -10 L 1450 42 C 1220 112, 980 6, 720 56 C 460 106, 220 18, -10 64 Z"
          fill="var(--bg-base, var(--g-orange-red))"
        />
        <path
          d="M -10 64 C 220 18, 460 106, 720 56 C 980 6, 1220 112, 1450 42"
          fill="none"
          stroke="var(--card-accent-rim, #090909)"
          strokeWidth="12"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M -10 64 C 220 18, 460 106, 720 56 C 980 6, 1220 112, 1450 42"
          fill="none"
          stroke="#090909"
          strokeWidth="5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};
