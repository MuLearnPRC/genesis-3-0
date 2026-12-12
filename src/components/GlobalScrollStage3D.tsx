import React, { useEffect, useRef } from 'react';
import {
  AuspiciousCloudMotif,
  BambooStalkMotif,
  EndlessKnotMotif,
  LuckyCoinsMotif,
  OctagonFrameMotif,
  PlumRosetteMotif,
  StarburstMotif,
} from './Motifs';
import './GlobalScrollStage3D.css';

interface PlaneMotionSpec {
  dx: number;
  dy: number;
  dz: number;
  rx: number;
  ry: number;
  rz: number;
  floatAmp: number;
  floatSpeed: number;
  phase: number;
}

const PLANE_SPECS: Record<string, PlaneMotionSpec> = {
  'stage-cloud-top-left': { dx: 22, dy: 88, dz: 80, rx: 6, ry: 18, rz: 4, floatAmp: 8, floatSpeed: 0.8, phase: 0.2 },
  'stage-knot-right': { dx: -18, dy: -82, dz: 70, rx: 12, ry: -16, rz: 55, floatAmp: 7, floatSpeed: 0.9, phase: 1.4 },
  'stage-octagon-left': { dx: 16, dy: -92, dz: 85, rx: 10, ry: 26, rz: 105, floatAmp: 6, floatSpeed: 0.7, phase: 2.1 },
  'stage-cloud-mid-right': { dx: -24, dy: 90, dz: 75, rx: -6, ry: -20, rz: -4, floatAmp: 9, floatSpeed: 0.75, phase: 3.0 },
  'stage-coins-left': { dx: 20, dy: 86, dz: 80, rx: 10, ry: -22, rz: 12, floatAmp: 7, floatSpeed: 0.85, phase: 0.8 },
  'stage-bamboo-right': { dx: -14, dy: -85, dz: 65, rx: 6, ry: -18, rz: -8, floatAmp: 6, floatSpeed: 0.65, phase: 2.7 },
  'stage-bamboo-left': { dx: 14, dy: 85, dz: 65, rx: -6, ry: 18, rz: 8, floatAmp: 6, floatSpeed: 0.68, phase: 4.1 },
  'stage-octagon-right': { dx: -16, dy: -90, dz: 85, rx: -10, ry: -26, rz: -105, floatAmp: 6, floatSpeed: 0.72, phase: 1.9 },
  'stage-knot-left': { dx: 18, dy: 82, dz: 70, rx: -12, ry: 16, rz: -55, floatAmp: 7, floatSpeed: 0.88, phase: 3.6 },
  'stage-starburst-right': { dx: -16, dy: -86, dz: 80, rx: 10, ry: -18, rz: 120, floatAmp: 7, floatSpeed: 0.82, phase: 5.0 },
  'stage-cloud-low-left': { dx: 20, dy: -86, dz: 75, rx: 6, ry: 16, rz: 4, floatAmp: 8, floatSpeed: 0.74, phase: 2.4 },
  'stage-rosette-low-right': { dx: -16, dy: 82, dz: 70, rx: -10, ry: 18, rz: -85, floatAmp: 7, floatSpeed: 0.86, phase: 4.7 },
};

/**
 * Persistent site-wide 3D scroll diorama layer.
 * Keeps all 12 motifs spread across the full document height (~14% to 17% apart
 * per flank so they never overlap) while animating every plane smoothly in
 * 3D perspective using scroll-linked inertial parallax and idle drift.
 */
export const GlobalScrollStage3D: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const planePairs: Array<{ el: HTMLElement; spec: PlaneMotionSpec; offsetTop: number }> = [];

    if (stageRef.current) {
      const nodes = Array.from(
        stageRef.current.querySelectorAll<HTMLElement>('.stage-plane')
      );
      for (const el of nodes) {
        const key = Array.from(el.classList).find((cls: string) => cls in PLANE_SPECS);
        if (key) {
          planePairs.push({ el, spec: PLANE_SPECS[key], offsetTop: el.offsetTop });
        }
      }
    }

    let cachedMaxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - document.documentElement.clientHeight
    );
    let cachedVh = document.documentElement.clientHeight || window.innerHeight || 900;
    let cachedVw = document.documentElement.clientWidth || 1200;

    const refreshLayoutMetrics = () => {
      cachedVh = document.documentElement.clientHeight || window.innerHeight || 900;
      cachedVw = document.documentElement.clientWidth || 1200;
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - cachedVh);
      for (let i = 0; i < planePairs.length; i += 1) {
        planePairs[i].offsetTop = planePairs[i].el.offsetTop;
      }
    };

    const resizeObs = new ResizeObserver(refreshLayoutMetrics);
    if (document.body) {
      resizeObs.observe(document.body);
    }
    window.addEventListener('resize', refreshLayoutMetrics);

    let rafId = 0;
    let smoothScroll = window.scrollY;
    let prevTime = performance.now();
    const startTime = prevTime;

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - prevTime) / 1000, 0.004), 0.05);
      prevTime = now;

      const introState = document.documentElement.getAttribute('data-intro');
      if (introState === 'hold' || introState === 'transforming') {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const targetScroll = window.scrollY;
      smoothScroll += (targetScroll - smoothScroll) * Math.min(1, dt * 7.5);
      if (Math.abs(targetScroll - smoothScroll) < 0.05) {
        smoothScroll = targetScroll;
      }

      const rawProgress = smoothScroll >= cachedMaxScroll - 2 ? 1 : smoothScroll / cachedMaxScroll;
      const docProgress = Math.min(1, Math.max(0, rawProgress));
      const t = (now - startTime) * 0.001;

      if (waveRef.current) {
        const wx = Math.sin(docProgress * Math.PI) * -3.5;
        const wy = (docProgress - 0.5) * 4;
        const wScale = 1 + Math.sin(docProgress * Math.PI) * 0.04;
        waveRef.current.style.transform = `translate3d(${wx.toFixed(2)}%, ${wy.toFixed(2)}%, 0) scale(${wScale.toFixed(3)})`;
      }

      if (cachedVw > 1180) {
        for (let i = 0; i < planePairs.length; i += 1) {
          const { el, spec, offsetTop } = planePairs[i];
          const relScroll = (offsetTop - smoothScroll - cachedVh * 0.42) / (cachedVh * 0.95);
          const p = -Math.max(-1.15, Math.min(1.15, relScroll));

          const breathSin = Math.sin(t * spec.floatSpeed + spec.phase);
          const breathCos = Math.cos(t * spec.floatSpeed * 0.85 + spec.phase);

          const tx = p * spec.dx + breathSin * (spec.floatAmp * 0.7);
          const ty = p * spec.dy + breathCos * spec.floatAmp;
          const tz = p * spec.dz + breathSin * 14;
          const rx = p * spec.rx + breathCos * 4;
          const ry = p * spec.ry + breathSin * 7;
          const rz = p * spec.rz + breathCos * 4;

          el.style.transform =
            `perspective(1400px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) ` +
            `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      window.removeEventListener('resize', refreshLayoutMetrics);
    };
  }, []);

  return (
    <>
      {/* Fixed Viewport Ambient Radial Backdrop */}
      <div className="stage-peach-backdrop" aria-hidden="true">
        <div ref={waveRef} className="stage-peach-wave" />
      </div>

      {/* Full-Height 3D Scroll Diorama Layer (Evenly Spaced Across All Sections) */}
      <div ref={stageRef} className="global-scroll-stage-3d" aria-hidden="true">

        {/* Far Depth Layer: Drifting Auspicious Clouds & Starbursts */}
        <div className="stage-plane stage-cloud-top-left">
          <AuspiciousCloudMotif size={150} interactive={false} />
        </div>
        <div className="stage-plane stage-cloud-mid-right">
          <AuspiciousCloudMotif size={170} interactive={false} />
        </div>
        <div className="stage-plane stage-cloud-low-left">
          <AuspiciousCloudMotif size={140} interactive={false} />
        </div>

        {/* Mid-Depth Perimeter: Rotating Octagons, Endless Knots, Bamboo & Lucky Coins */}
        <div className="stage-plane stage-octagon-left">
          <OctagonFrameMotif size={135} interactive={false} />
        </div>
        <div className="stage-plane stage-octagon-right">
          <OctagonFrameMotif size={150} interactive={false} />
        </div>

        <div className="stage-plane stage-bamboo-left">
          <BambooStalkMotif size={64} interactive={false} />
        </div>
        <div className="stage-plane stage-bamboo-right">
          <BambooStalkMotif size={68} interactive={false} />
        </div>

        <div className="stage-plane stage-knot-left">
          <EndlessKnotMotif size={78} interactive={false} />
        </div>
        <div className="stage-plane stage-knot-right">
          <EndlessKnotMotif size={72} interactive={false} />
        </div>

        <div className="stage-plane stage-coins-left">
          <LuckyCoinsMotif size={130} interactive={false} />
        </div>
        <div className="stage-plane stage-starburst-right">
          <StarburstMotif size={110} interactive={false} />
        </div>
        <div className="stage-plane stage-rosette-low-right">
          <PlumRosetteMotif size={76} interactive={false} />
        </div>
      </div>
    </>
  );
};
