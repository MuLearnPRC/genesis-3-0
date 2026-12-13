import React, { useCallback, useEffect, useRef, useState } from 'react';
import { EVENT_CONFIG } from '../config/event';
import { ProceduralCanvas } from './ProceduralCanvas';
import './FirstLoadIntro.css';

export type IntroPhase = 'hold' | 'transforming' | 'settling' | 'done';

interface FirstLoadIntroProps {
  phase: IntroPhase;
  onStartTransform: () => void;
  onStartSettle: () => void;
  onComplete: () => void;
  onSkip: () => void;
}

interface FlyDeltas {
  gx: number;
  gy: number;
  gs: number;
  ex: number;
  ey: number;
  es: number;
}

interface StageParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  colorIdx: number;
  alpha: number;
  targetAlpha: number;
  phase: number;
  glow: boolean;
  burstTimeLeft: number;
  fadingOut?: boolean;
}

interface ShockRipple {
  x: number;
  y: number;
  maxR: number;
  color: string;
  age: number;
  maxAge: number;
  reverse?: boolean;
  lineWidth?: number;
}

type IgniteMode = 'idle' | 'holding' | 'turbo' | 'draining' | 'climax';

function createGlowSprite(color: string): HTMLCanvasElement {
  const size = 32;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (octx) {
    const c = size / 2;
    const grad = octx.createRadialGradient(c, c, 0, c, c, c);
    grad.addColorStop(0, color);
    grad.addColorStop(0.26, color);
    grad.addColorStop(0.52, `${color}44`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
  }
  return off;
}

function createRadialSprite(stops: ReadonlyArray<[number, string]>): HTMLCanvasElement {
  const size = 128;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (octx) {
    const c = size / 2;
    const grad = octx.createRadialGradient(c, c, 0, c, c, c);
    for (const [offset, col] of stops) {
      grad.addColorStop(offset, col);
    }
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
  }
  return off;
}

const DEFAULT_DELTAS: FlyDeltas = {
  gx: 0,
  gy: 0,
  gs: 1,
  ex: 0,
  ey: 0,
  es: 1,
};

const EMBER_COLORS = ['#f5cfab', '#f29b7e', '#6ec7cf', '#dcd0ee', '#f6f1fa'] as const;
const TAU = Math.PI * 2;

function drawIntroLantern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mode: 'amber' | 'crimson',
  time: number,
  pulse: number,
  phaseOffset: number
) {
  ctx.save();
  ctx.scale(w / 56, h / 88);

  const isAmber = mode === 'amber';
  const flicker = 0.86 + 0.14 * Math.sin(time * 5.2 + phaseOffset) + pulse * 0.25;
  const tasselSway = Math.sin(time * 2.4 + phaseOffset) * 3.2;

  const aura = ctx.createRadialGradient(28, 35, 3, 28, 35, 26);
  aura.addColorStop(
    0,
    isAmber
      ? `rgba(242, 155, 126, ${0.44 * flicker})`
      : `rgba(110, 199, 207, ${0.44 * flicker})`
  );
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, 56, 88);

  ctx.beginPath();
  ctx.moveTo(13, 14);
  ctx.quadraticCurveTo(28, 12, 43, 14);
  ctx.bezierCurveTo(49, 27, 49, 45, 43, 56);
  ctx.quadraticCurveTo(28, 58, 13, 56);
  ctx.bezierCurveTo(7, 45, 7, 27, 13, 14);
  ctx.closePath();

  const bodyGrad = ctx.createRadialGradient(28, 35, 2, 28, 35, 22);
  bodyGrad.addColorStop(0, isAmber ? '#f29b7e' : '#6ec7cf');
  bodyGrad.addColorStop(1, isAmber ? '#dc7b63' : '#255e67');
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(13, 27, 36, 0.48)';
  ctx.lineWidth = 1.1;
  [-1, 0, 1].forEach((dir) => {
    ctx.beginPath();
    ctx.moveTo(28 + dir * 9, 14);
    ctx.bezierCurveTo(28 + dir * 14, 28, 28 + dir * 14, 44, 28 + dir * 9, 56);
    ctx.stroke();
  });

  const core = ctx.createRadialGradient(28, 35, 1, 28, 35, 13 * flicker);
  core.addColorStop(0, isAmber ? '#fff0db' : '#eefdff');
  core.addColorStop(0.55, isAmber ? 'rgba(245, 207, 171, 0.88)' : 'rgba(110, 199, 207, 0.88)');
  core.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.ellipse(28, 35, 9 * flicker, 13 * flicker, 0, 0, TAU);
  ctx.fill();

  ctx.fillStyle = '#172e3d';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(17, 9, 22, 5, 2);
  ctx.roundRect(18, 56, 20, 5, 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = isAmber ? '#f29b7e' : '#dcd0ee';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(28, 61);
  ctx.quadraticCurveTo(28 + tasselSway * 0.4, 72, 28 + tasselSway, 83);
  ctx.stroke();

  ctx.fillStyle = '#f5cfab';
  ctx.beginPath();
  ctx.arc(28 + tasselSway * 0.2, 64.5, 2, 0, TAU);
  ctx.fill();

  ctx.restore();
}

export const FirstLoadIntro: React.FC<FirstLoadIntroProps> = ({
  phase,
  onStartTransform,
  onStartSettle,
  onComplete,
  onSkip,
}) => {
  const [deltas, setDeltas] = useState<FlyDeltas>(DEFAULT_DELTAS);
  const [loadPct, setLoadPct] = useState(0);
  const [lanternModes, setLanternModes] = useState<{ left: 'amber' | 'crimson'; right: 'amber' | 'crimson' }>({
    left: 'amber',
    right: 'crimson',
  });
  const [igniteStage, setIgniteStage] = useState<'idle' | 'charging' | 'climax'>('idle');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const genesisSlotRef = useRef<HTMLDivElement | null>(null);
  const editionSlotRef = useRef<HTMLDivElement | null>(null);
  const chargeBarRef = useRef<HTMLSpanElement | null>(null);
  const chargeGlowRef = useRef<HTMLSpanElement | null>(null);
  const enterBtnRef = useRef<HTMLButtonElement | null>(null);

  const particlesRef = useRef<StageParticle[]>([]);
  const maxParticlesRef = useRef<number>(300);
  const ripplesRef = useRef<ShockRipple[]>([]);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const loadPctRef = useRef(0);
  const igniteRef = useRef<{ mode: IgniteMode; progress: number; peakRemaining: number }>({
    mode: 'idle',
    progress: 0,
    peakRemaining: 0,
  });
  const igniteStageRef = useRef<'idle' | 'charging' | 'climax'>('idle');
  const canvasFadeRef = useRef(1);
  const enteredRef = useRef(false);
  const phaseRef = useRef(phase);

  useEffect(() => {
    phaseRef.current = phase;
    if (phase === 'hold') {
      enteredRef.current = false;
      igniteRef.current = { mode: 'idle', progress: 0, peakRemaining: 0 };
      igniteStageRef.current = 'idle';
      canvasFadeRef.current = 1;
      if (chargeBarRef.current) {
        chargeBarRef.current.style.transform = 'scaleX(0)';
      }
      if (chargeGlowRef.current) {
        chargeGlowRef.current.style.opacity = '0';
      }
      if (
        document.activeElement instanceof HTMLElement &&
        stageRef.current &&
        !stageRef.current.contains(document.activeElement)
      ) {
        document.activeElement.blur();
      }
      enterBtnRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const spawnFirework = useCallback((px: number, py: number, count = 24, radius = 98) => {
    const color = EMBER_COLORS[Math.floor(Math.random() * 3)];
    ripplesRef.current.push({
      x: px,
      y: py,
      maxR: radius,
      color,
      age: 0,
      maxAge: 0.76,
    });

    const pool = particlesRef.current;
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * TAU + (Math.random() - 0.5) * 0.28;
      const speed = 85 + Math.random() * 210;
      const colorIdx = Math.floor(Math.random() * EMBER_COLORS.length);
      pool.push({
        x: px,
        y: py,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - 22,
        r: 1.25 + Math.random() * 2.15,
        color: EMBER_COLORS[colorIdx],
        colorIdx,
        alpha: 0.96,
        targetAlpha: 0.42 + Math.random() * 0.48,
        phase: Math.random() * TAU,
        glow: i % 3 === 0,
        burstTimeLeft: 0.58 + Math.random() * 0.32,
      });
    }

    // Mark oldest non-fading particles beyond the viewport cap to dissolve smoothly
    const cap = maxParticlesRef.current;
    let activeCount = 0;
    for (let i = 0; i < pool.length; i += 1) {
      if (!pool[i].fadingOut) activeCount += 1;
    }
    let excess = activeCount - cap;
    if (excess > 0) {
      for (let i = 0; i < pool.length && excess > 0; i += 1) {
        if (!pool[i].fadingOut) {
          pool[i].fadingOut = true;
          excess -= 1;
        }
      }
    }
    if (pool.length > cap + 90) {
      particlesRef.current = pool.slice(-(cap + 90));
    }
  }, []);

  const measureFlyDeltas = useCallback(() => {
    const targetGenesis = document.querySelector<HTMLElement>('[data-intro-target="genesis"]');
    const targetEdition = document.querySelector<HTMLElement>('[data-intro-target="edition"]');

    if (
      !targetGenesis ||
      !targetEdition ||
      !genesisSlotRef.current ||
      !editionSlotRef.current
    ) {
      return;
    }

    const tGenRect = targetGenesis.getBoundingClientRect();
    const tEdRect = targetEdition.getBoundingClientRect();
    const iGenRect = genesisSlotRef.current.getBoundingClientRect();
    const iEdRect = editionSlotRef.current.getBoundingClientRect();

    if (iGenRect.width > 0 && iEdRect.width > 0) {
      setDeltas({
        gx: tGenRect.left + tGenRect.width / 2 - (iGenRect.left + iGenRect.width / 2),
        gy: tGenRect.top + tGenRect.height / 2 - (iGenRect.top + iGenRect.height / 2),
        gs: tGenRect.width / iGenRect.width,
        ex: tEdRect.left + tEdRect.width / 2 - (iEdRect.left + iEdRect.width / 2),
        ey: tEdRect.top + tEdRect.height / 2 - (iEdRect.top + iEdRect.height / 2),
        es: tEdRect.width / iEdRect.width,
      });
    }
  }, []);

  const handleEnter = useCallback(() => {
    if (phaseRef.current !== 'hold' || enteredRef.current) return;
    enteredRef.current = true;
    igniteRef.current.mode = 'climax';
    igniteRef.current.progress = 1;
    if (chargeBarRef.current) {
      chargeBarRef.current.style.transform = 'scaleX(1)';
    }
    if (chargeGlowRef.current) {
      chargeGlowRef.current.style.opacity = '1';
    }
    setTilt({ rx: 0, ry: 0 });
    const stage = stageRef.current;
    if (stage) {
      const rect = stage.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const diag = Math.hypot(rect.width, rect.height);
      spawnFirework(cx, cy, 44, Math.max(rect.width, rect.height) * 0.36);
      ripplesRef.current.push(
        {
          x: cx,
          y: cy,
          maxR: diag * 0.46,
          color: '#f6f1fa',
          age: 0,
          maxAge: 0.62,
          lineWidth: 3.4,
        },
        {
          x: cx,
          y: cy,
          maxR: diag * 0.64,
          color: '#6ec7cf',
          age: 0,
          maxAge: 0.86,
          lineWidth: 2.8,
        },
        {
          x: cx,
          y: cy,
          maxR: diag * 0.84,
          color: '#f29b7e',
          age: 0,
          maxAge: 1.05,
          lineWidth: 2.4,
        }
      );
      // Supernova radial blast pushing imploded particles outward in glowing streaks
      const pool = particlesRef.current;
      for (let i = 0; i < pool.length; i += 1) {
        const p = pool[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const nx = dist < 4 ? Math.cos(i * 2.399) : dx / dist;
        const ny = dist < 4 ? Math.sin(i * 2.399) : dy / dist;
        const impulse = 460 + (1 - Math.min(1, dist / 480)) * 540;
        p.vx = p.vx * 0.25 + nx * impulse;
        p.vy = p.vy * 0.25 + ny * impulse;
        p.burstTimeLeft = Math.max(p.burstTimeLeft, 0.68);
      }
    }
    measureFlyDeltas();
    onStartTransform();
  }, [measureFlyDeltas, onStartTransform, spawnFirework]);

  const startIgnitionTurbo = useCallback(() => {
    if (phaseRef.current !== 'hold' || enteredRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      handleEnter();
      return;
    }
    const ig = igniteRef.current;
    if (ig.mode !== 'climax') {
      if (ig.progress < 0.14 && stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect();
        const minDim = Math.min(rect.width, rect.height);
        ripplesRef.current.push(
          {
            x: rect.width / 2,
            y: rect.height / 2,
            maxR: minDim * 0.56,
            color: '#dcd0ee',
            age: 0,
            maxAge: 0.48,
            reverse: true,
            lineWidth: 2.4,
          },
          {
            x: rect.width / 2,
            y: rect.height / 2,
            maxR: minDim * 0.4,
            color: '#6ec7cf',
            age: 0,
            maxAge: 0.42,
            reverse: true,
            lineWidth: 2.0,
          }
        );
      }
      ig.mode = 'turbo';
      if (igniteStageRef.current === 'idle') {
        igniteStageRef.current = 'charging';
        setIgniteStage('charging');
      }
    }
  }, [handleEnter]);

  // Smooth calibration progress 0 -> 100%
  useEffect(() => {
    if (phase !== 'hold') return;
    let raf = 0;
    const start = performance.now();
    const duration = 1180;

    const tickProgress = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      loadPctRef.current = pct;
      setLoadPct(pct);
      if (t < 1) {
        raf = window.requestAnimationFrame(tickProgress);
      }
    };

    raf = window.requestAnimationFrame(tickProgress);
    return () => window.cancelAnimationFrame(raf);
  }, [phase]);

  // Automatic 3–5 fireworks salvo every 3 seconds while intro is active
  useEffect(() => {
    if (phase !== 'hold') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const childTimers: number[] = [];

    const launchSalvo = () => {
      const stage = stageRef.current;
      if (!stage || document.hidden || phaseRef.current !== 'hold') return;
      const rect = stage.getBoundingClientRect();
      const count = 3 + Math.floor(Math.random() * 3); // 3 to 5 fireworks

      for (let i = 0; i < count; i += 1) {
        const delay = i * (160 + Math.random() * 140);
        const timerId = window.setTimeout(() => {
          if (phaseRef.current !== 'hold' || document.hidden) return;
          const fx = rect.width * (0.12 + Math.random() * 0.76);
          const fy = rect.height * (0.14 + Math.random() * 0.56);
          spawnFirework(fx, fy, 28 + Math.floor(Math.random() * 12), 95 + Math.random() * 45);
        }, delay);
        childTimers.push(timerId);
      }
    };

    const initialTimer = window.setTimeout(launchSalvo, 320);
    const intervalId = window.setInterval(launchSalvo, 3000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(intervalId);
      childTimers.forEach((id) => window.clearTimeout(id));
    };
  }, [phase, spawnFirework]);

  // Fullscreen interactive Canvas physics simulation (dense embers + permanent repel field)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const emberSprites = EMBER_COLORS.map((c) => createGlowSprite(c));
    const chargeAuraSprite = createRadialSprite([
      [0, 'rgba(110, 199, 207, 0.56)'],
      [0.42, 'rgba(242, 155, 126, 0.34)'],
      [1, 'rgba(0, 0, 0, 0)'],
    ]);
    const climaxAuraSprite = createRadialSprite([
      [0, 'rgba(246, 241, 250, 0.94)'],
      [0.42, 'rgba(245, 207, 171, 0.62)'],
      [1, 'rgba(0, 0, 0, 0)'],
    ]);
    const spotSprite = createRadialSprite([
      [0, 'rgba(220, 208, 238, 0.16)'],
      [0.5, 'rgba(72, 155, 163, 0.1)'],
      [1, 'rgba(0, 0, 0, 0)'],
    ]);

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr =
      width >= 1600
        ? Math.min(window.devicePixelRatio || 1, 1.25)
        : Math.min(window.devicePixelRatio || 1, 1.5);

    const initParticles = (w: number, h: number) => {
      const initialCount = w < 640 ? 85 : 150;
      particlesRef.current = Array.from({ length: initialCount }, (_, i) => {
        const baseAlpha = 0.34 + Math.random() * 0.54;
        const colorIdx = Math.floor(Math.random() * EMBER_COLORS.length);
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 22,
          vy: -10 - Math.random() * 22,
          r: 0.95 + Math.random() * 2.3,
          color: EMBER_COLORS[colorIdx],
          colorIdx,
          alpha: baseAlpha,
          targetAlpha: baseAlpha,
          phase: Math.random() * TAU,
          glow: i % 4 === 0,
          burstTimeLeft: 0,
        };
      });
    };

    const syncSize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr =
        width >= 1600
          ? Math.min(window.devicePixelRatio || 1, 1.25)
          : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      maxParticlesRef.current = width < 640 ? 160 : 300;
      if (particlesRef.current.length === 0) {
        initParticles(width, height);
      }
    };

    syncSize();
    const resizeObs = new ResizeObserver(syncSize);
    resizeObs.observe(canvas);

    let raf = 0;
    let prev = performance.now();
    const start = prev;

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - prev) / 1000, 0.004), 0.05);
      prev = now;
      const t = (now - start) * 0.001;

      const ig = igniteRef.current;
      if (phaseRef.current === 'hold' && !enteredRef.current) {
        if (ig.mode === 'holding') {
          ig.progress = Math.min(1, ig.progress + dt * 0.92);
        } else if (ig.mode === 'turbo') {
          ig.progress = Math.min(1, ig.progress + dt * 1.95);
        } else if (ig.mode === 'draining') {
          ig.progress = Math.max(0, ig.progress - dt * 2.1);
          if (ig.progress <= 0) {
            ig.mode = 'idle';
            if (igniteStageRef.current !== 'idle') {
              igniteStageRef.current = 'idle';
              setIgniteStage('idle');
            }
          }
        }

        if (chargeBarRef.current) {
          chargeBarRef.current.style.transform = `scaleX(${ig.progress.toFixed(4)})`;
        }
        if (chargeGlowRef.current) {
          chargeGlowRef.current.style.opacity = ig.progress.toFixed(3);
        }

        if (ig.progress > 0 && ig.mode !== 'climax' && igniteStageRef.current === 'idle') {
          igniteStageRef.current = 'charging';
          setIgniteStage('charging');
        }

        if (ig.progress >= 1 && ig.mode !== 'climax') {
          ig.mode = 'climax';
          ig.peakRemaining = 0.16;
          igniteStageRef.current = 'climax';
          setIgniteStage('climax');
          // Singularity compression ring collapse into core before supernova detonation
          ripplesRef.current.push({
            x: width / 2,
            y: height / 2,
            maxR: Math.min(width, height) * 0.24,
            color: '#f8fafc',
            age: 0,
            maxAge: 0.18,
            reverse: true,
            lineWidth: 2.8,
          });
        } else if (ig.mode === 'climax') {
          ig.peakRemaining -= dt;
          if (ig.peakRemaining <= 0) {
            handleEnter();
          }
        }
      }

      const targetFade =
        phaseRef.current === 'hold' ? 1 : phaseRef.current === 'transforming' ? 0.58 : 0;
      canvasFadeRef.current += (targetFade - canvasFadeRef.current) * (1 - Math.exp(-4.2 * dt));
      const fade = canvasFadeRef.current;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = fade;

      const cx = width / 2;
      const cy = height / 2;
      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;
      const igniteLevel = ig.progress;

      if (igniteLevel > 0.01 && phaseRef.current === 'hold') {
        const isClimaxFlash = ig.mode === 'climax';
        const coreR = Math.min(width, height) * (isClimaxFlash ? 0.34 : 0.16 + igniteLevel * 0.26);
        ctx.globalAlpha = fade * (isClimaxFlash ? 1 : 0.45 + igniteLevel * 0.55);
        ctx.drawImage(
          isClimaxFlash ? climaxAuraSprite : chargeAuraSprite,
          cx - coreR,
          cy - coreR,
          coreR * 2,
          coreR * 2
        );
        ctx.globalAlpha = fade;
      }

      if (pointerRef.current.active && ig.mode === 'idle') {
        ctx.drawImage(spotSprite, px - 220, py - 220, 440, 440);
      }

      // Subtle horizon Mt. Fuji silhouette
      const sealRadius = Math.min(width, height) * (width < 640 ? 0.34 : 0.27);
      if (!prefersReduced) {
        const horizonY = cy + sealRadius * 0.78;
        ctx.save();
        ctx.fillStyle = 'rgba(23, 46, 61, 0.44)';
        ctx.beginPath();
        ctx.moveTo(cx - sealRadius * 1.45, horizonY);
        ctx.quadraticCurveTo(cx - sealRadius * 0.55, horizonY - sealRadius * 0.24, cx - sealRadius * 0.18, horizonY - sealRadius * 0.62);
        ctx.lineTo(cx + sealRadius * 0.18, horizonY - sealRadius * 0.62);
        ctx.quadraticCurveTo(cx + sealRadius * 0.55, horizonY - sealRadius * 0.24, cx + sealRadius * 1.45, horizonY);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Procedural orbiting Japanese City Pop calibration rings behind title
      const progAngle = (loadPctRef.current / 100) * TAU;
      const spinBoost = 1 + igniteLevel * 9.5;
      const contraction = ig.mode === 'climax' ? 0.52 : 1 - igniteLevel * 0.44;

      ctx.save();
      ctx.translate(cx, cy);

      ctx.save();
      ctx.rotate(t * 0.12 * spinBoost);
      ctx.strokeStyle = `rgba(110, 199, 207, ${(0.22 + igniteLevel * 0.44).toFixed(3)})`;
      ctx.lineWidth = 1 + igniteLevel * 1.1;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, sealRadius * 1.14 * contraction, 0, TAU);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.rotate(-t * 0.09 * spinBoost + (pointerRef.current.x - 0.5) * 0.35);
      ctx.strokeStyle =
        ig.mode === 'climax'
          ? 'rgba(246, 241, 250, 0.94)'
          : `rgba(245, 207, 171, ${(0.24 + igniteLevel * 0.56).toFixed(3)})`;
      ctx.lineWidth = 1.25 + igniteLevel * 1.5;
      ctx.beginPath();
      const octR = sealRadius * contraction;
      for (let k = 0; k < 8; k += 1) {
        const a = (k * TAU) / 8 + Math.PI / 8;
        const ox = Math.cos(a) * octR;
        const oy = Math.sin(a) * octR;
        if (k === 0) ctx.moveTo(ox, oy);
        else ctx.lineTo(ox, oy);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = `rgba(242, 155, 126, ${(0.58 + igniteLevel * 0.4).toFixed(3)})`;
      ctx.lineWidth = 2 + igniteLevel * 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, sealRadius * 0.9 * contraction, -Math.PI / 2, -Math.PI / 2 + progAngle);
      ctx.stroke();

      ctx.restore();

      // Update & draw persistent embers + settled firework particles with implosion suction & blast streaks
      const particles = particlesRef.current;
      const survivors: StageParticle[] = [];
      const isCharging =
        phaseRef.current === 'hold' && (ig.mode === 'holding' || ig.mode === 'turbo');
      const vortexFactor = isCharging
        ? (ig.mode === 'turbo' ? 2.4 : 1.1) + igniteLevel * 3.4
        : 0;

      const allowPointerLines =
        pointerRef.current.active &&
        ig.mode === 'idle' &&
        phaseRef.current === 'hold';
      ctx.lineCap = 'round';

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (p.fadingOut) {
          p.alpha -= dt * 1.45;
          if (p.alpha <= 0.01) continue;
        } else if (p.alpha !== p.targetAlpha) {
          p.alpha += (p.targetAlpha - p.alpha) * Math.min(1, dt * 1.8);
        }

        if (!prefersReduced) {
          const isBursting = p.burstTimeLeft > 0;
          if (isBursting) {
            p.burstTimeLeft = Math.max(0, p.burstTimeLeft - dt);
            p.vy += 110 * dt;
          } else {
            p.vx += Math.sin(t * 0.95 + p.phase) * 11 * dt;
            p.vy += (Math.cos(t * 0.75 + p.phase) * 6 - 4) * dt;
          }

          if (vortexFactor > 0) {
            const dx = cx - p.x;
            const dy = cy - p.y;
            const dist = Math.hypot(dx, dy) + 1;
            p.vx += ((dx / dist) * 290 * vortexFactor - (dy / dist) * 195 * vortexFactor) * dt;
            p.vy += ((dy / dist) * 290 * vortexFactor + (dx / dist) * 195 * vortexFactor) * dt;
          } else if (pointerRef.current.active) {
            const dx = px - p.x;
            const dy = py - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 3 && dist < 230) {
              const strength = (1 - dist / 230) * 240;
              p.vx -= (dx / dist) * strength * 1.65 * dt;
              p.vy -= (dy / dist) * strength * 1.65 * dt;
            }
          }

          const damping = isBursting ? 0.16 : 0.28;
          p.vx *= Math.pow(damping, dt);
          p.vy *= Math.pow(damping, dt);
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Keep newly burst firework particles inside stage bounds; wrap settled drifting particles
          if (isBursting) {
            if (p.x < 8) {
              p.x = 8;
              p.vx = Math.abs(p.vx) * 0.65;
            } else if (p.x > width - 8) {
              p.x = width - 8;
              p.vx = -Math.abs(p.vx) * 0.65;
            }
            if (p.y < 8) {
              p.y = 8;
              p.vy = Math.abs(p.vy) * 0.65;
            } else if (p.y > height - 8) {
              p.y = height - 8;
              p.vy = -Math.abs(p.vy) * 0.65;
            }
          } else {
            if (p.x < -12) p.x = width + 12;
            if (p.x > width + 12) p.x = -12;
            if (p.y < -12) p.y = height + 12;
            if (p.y > height + 12) p.y = -12;
          }
        }

        survivors.push(p);

        if (allowPointerLines && !p.fadingOut) {
          const d = Math.hypot(px - p.x, py - p.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(110, 199, 207, ${((1 - d / 130) * 0.3).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(px, py);
            ctx.stroke();
          }
        }

        const pulseAlpha = fade * (p.alpha * (0.68 + 0.32 * Math.sin(t * 2.7 + p.phase)));
        const speedSq = p.vx * p.vx + p.vy * p.vy;
        if (speedSq > 22500) {
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = pulseAlpha * 0.62;
          ctx.lineWidth = Math.max(1, p.r * 0.9);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03);
          ctx.stroke();
        }

        const stampSize = p.glow || p.burstTimeLeft > 0 ? p.r * 6.2 : p.r * 3.8;
        const halfStamp = stampSize * 0.5;
        ctx.globalAlpha = pulseAlpha;
        ctx.drawImage(
          emberSprites[p.colorIdx],
          p.x - halfStamp,
          p.y - halfStamp,
          stampSize,
          stampSize
        );
      }
      particlesRef.current = survivors;

      // Draw expanding & imploding shock ripples
      const nextRipples: ShockRipple[] = [];
      for (const rip of ripplesRef.current) {
        rip.age += dt;
        if (rip.age >= rip.maxAge) continue;
        nextRipples.push(rip);

        const p = rip.age / rip.maxAge;
        const r = rip.reverse
          ? 12 + (rip.maxR - 12) * Math.pow(1 - p, 2)
          : 10 + (rip.maxR - 10) * (1 - Math.pow(1 - p, 3));
        const baseWidth = rip.lineWidth ?? 2;
        ctx.strokeStyle = rip.color;
        ctx.globalAlpha = fade * (rip.reverse ? 0.25 + p * 0.65 : (1 - p) * 0.72);
        ctx.lineWidth = rip.reverse ? baseWidth * (0.5 + p * 0.8) : baseWidth * (1 - p) + 0.6;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, r, 0, TAU);
        ctx.stroke();
      }
      ripplesRef.current = nextRipples;

      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      resizeObs.disconnect();
    };
  }, [handleEnter]);

  // Keep landing target aligned if viewport resizes mid-flight
  useEffect(() => {
    if (phase !== 'transforming') return;
    window.addEventListener('resize', measureFlyDeltas);
    return () => window.removeEventListener('resize', measureFlyDeltas);
  }, [phase, measureFlyDeltas]);

  // Orchestrate transforming -> settling -> done
  useEffect(() => {
    if (phase === 'transforming') {
      const settleTimer = window.setTimeout(() => {
        onStartSettle();
      }, 760);
      return () => window.clearTimeout(settleTimer);
    }

    if (phase === 'settling') {
      const doneTimer = window.setTimeout(() => {
        onComplete();
      }, 380);
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase, onStartSettle, onComplete]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSkip();
      } else if (phase === 'hold' && (event.key === 'Enter' || event.key === ' ')) {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'BUTTON') return;
        event.preventDefault();
        startIgnitionTurbo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, startIgnitionTurbo, onSkip]);

  const handleBackdropPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== 'hold' || igniteRef.current.mode !== 'idle') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    pointerRef.current.active = true;

    setTilt({
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 10,
    });
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (phase !== 'hold') return;
    const rect = e.currentTarget.getBoundingClientRect();
    spawnFirework(e.clientX - rect.left, e.clientY - rect.top, 28, 98);
  };

  const toggleIntroLantern = (side: 'left' | 'right', e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setLanternModes((prev) => ({
      ...prev,
      [side]: prev[side] === 'amber' ? 'crimson' : 'amber',
    }));
    const stageRect = stageRef.current?.getBoundingClientRect();
    const btnRect = e.currentTarget.getBoundingClientRect();
    if (stageRect) {
      spawnFirework(
        btnRect.left - stageRect.left + btnRect.width / 2,
        btnRect.top - stageRect.top + btnRect.height * 0.65,
        26,
        110
      );
    }
  };

  const stageClass = [
    'first-load-intro',
    'is-drawing',
    igniteStage === 'charging' ? 'is-igniting' : '',
    igniteStage === 'climax' ? 'is-ignite-climax' : '',
    phase === 'transforming' ? 'is-transforming' : '',
    phase === 'settling' ? 'is-settling' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const flyStyle = {
    '--fly-genesis-x': `${deltas.gx.toFixed(2)}px`,
    '--fly-genesis-y': `${deltas.gy.toFixed(2)}px`,
    '--fly-genesis-s': deltas.gs.toFixed(4),
    '--fly-edition-x': `${deltas.ex.toFixed(2)}px`,
    '--fly-edition-y': `${deltas.ey.toFixed(2)}px`,
    '--fly-edition-s': deltas.es.toFixed(4),
    '--intro-rx': `${tilt.rx.toFixed(2)}deg`,
    '--intro-ry': `${tilt.ry.toFixed(2)}deg`,
  } as React.CSSProperties;

  return (
    <div
      ref={stageRef}
      className={stageClass}
      style={flyStyle}
      onPointerMove={handleBackdropPointerMove}
      onPointerUp={(e) => {
        if (e.pointerType !== 'mouse') {
          pointerRef.current.active = false;
          setTilt({ rx: 0, ry: 0 });
        }
      }}
      onPointerCancel={() => {
        pointerRef.current.active = false;
        setTilt({ rx: 0, ry: 0 });
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
        setTilt({ rx: 0, ry: 0 });
      }}
      onClick={handleBackdropClick}
      role={phase === 'hold' ? 'dialog' : undefined}
      aria-modal={phase === 'hold' ? true : undefined}
      aria-label={phase === 'hold' ? 'GENESIS 3.0 interactive welcome screen' : undefined}
      aria-hidden={phase !== 'hold'}
    >
      <div className="intro-backdrop" />
      <canvas ref={canvasRef} className="intro-stage-canvas" aria-hidden="true" />

      {/* Interactive Flanking Hanging Lanterns */}
      <div className="intro-lantern-layer">
        <button
          type="button"
          className={`intro-lantern-btn intro-lantern-left is-${lanternModes.left}`}
          onClick={(e) => toggleIntroLantern('left', e)}
          aria-pressed={lanternModes.left === 'crimson'}
          aria-label="Toggle left intro lantern glow"
        >
          <span className="intro-lantern-cord" aria-hidden="true" />
          <ProceduralCanvas
            width={56}
            height={88}
            interactive
            draw={(ctx, w, h, { time, pulse }) =>
              drawIntroLantern(ctx, w, h, lanternModes.left, time, pulse, 0.3)
            }
          />
        </button>

        <button
          type="button"
          className={`intro-lantern-btn intro-lantern-right is-${lanternModes.right}`}
          onClick={(e) => toggleIntroLantern('right', e)}
          aria-pressed={lanternModes.right === 'crimson'}
          aria-label="Toggle right intro lantern glow"
        >
          <span className="intro-lantern-cord" aria-hidden="true" />
          <ProceduralCanvas
            width={56}
            height={88}
            interactive
            draw={(ctx, w, h, { time, pulse }) =>
              drawIntroLantern(ctx, w, h, lanternModes.right, time, pulse, 2.2)
            }
          />
        </button>
      </div>

      {/* Centered Monumental Typography + FLIP Targets + Interactive Enter Trigger */}
      <div className="intro-stage-center">
        <div ref={genesisSlotRef} className="intro-word-flyer intro-word-genesis">
          <div className="intro-word-mover">
            <span className="intro-glyph-base intro-glyph-outline">
              {EVENT_CONFIG.name}
            </span>
            <span className="intro-glyph-base intro-glyph-fill">
              {EVENT_CONFIG.name}
            </span>
          </div>
        </div>

        <div ref={editionSlotRef} className="intro-word-flyer intro-word-edition">
          <div className="intro-word-mover">
            <span className="intro-glyph-base intro-glyph-outline">
              {EVENT_CONFIG.edition}
            </span>
            <span className="intro-glyph-base intro-glyph-fill">
              {EVENT_CONFIG.edition}
            </span>
          </div>
        </div>

        <div className="intro-controls-block" onClick={(e) => e.stopPropagation()}>
          <div className="intro-progress-track" aria-hidden="true">
            <div
              className="intro-progress-fill"
              style={{ transform: `scaleX(${loadPct / 100})` }}
            />
          </div>

          <button
            ref={enterBtnRef}
            type="button"
            className={`intro-enter-btn ${igniteStage !== 'idle' ? 'is-charging' : ''}`}
            onPointerDown={(e) => {
              if (e.button !== 0 && e.pointerType === 'mouse') return;
              if (igniteRef.current.mode === 'climax') return;
              igniteRef.current.mode = 'holding';
              if (igniteStageRef.current === 'idle') {
                igniteStageRef.current = 'charging';
                setIgniteStage('charging');
              }
            }}
            onPointerUp={() => {
              if (igniteRef.current.mode === 'holding') {
                startIgnitionTurbo();
              }
            }}
            onPointerLeave={() => {
              if (igniteRef.current.mode === 'holding') {
                igniteRef.current.mode = 'draining';
              }
            }}
            onPointerCancel={() => {
              if (igniteRef.current.mode === 'holding') {
                igniteRef.current.mode = 'draining';
              }
            }}
            onClick={() => {
              if (igniteRef.current.mode !== 'climax') {
                startIgnitionTurbo();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                startIgnitionTurbo();
              }
            }}
          >
            <span ref={chargeGlowRef} className="intro-enter-glow" aria-hidden="true" />
            <span ref={chargeBarRef} className="intro-enter-charge" aria-hidden="true" />
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3 5c6 1.5 12 1.5 18 0l-.8 2.4C14.8 8.6 9.2 8.6 3.8 7.4L3 5zm2.5 4.8h13v2h-2.2V20h-2.3v-8.2H10V20H7.7v-8.2H5.5v-2z" />
            </svg>
            <span>
              {igniteStage === 'climax'
                ? 'Ignited'
                : igniteStage === 'charging'
                  ? 'Igniting...'
                  : `Enter ${EVENT_CONFIG.fullName}`}
            </span>
          </button>

          <p className="intro-tap-hint mono-data">
            Click or hold to enter · Click sky for fireworks
          </p>
        </div>
      </div>

      {/* Bottom Interactive Telemetry Bar */}
      <div className="intro-bottombar mono-data" onClick={(e) => e.stopPropagation()}>
        <span className="intro-bottom-org">{EVENT_CONFIG.organizers}</span>
      </div>
    </div>
  );
};
