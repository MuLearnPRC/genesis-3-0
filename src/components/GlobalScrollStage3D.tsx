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
 * Keeps all 12 motifs spread across the full document height (~14%–17% apart
 * per flank so they never overlap) while animating every plane smoothly in
 * 3D perspective using scroll-linked inertial parallax and idle drift.
 */
/** Articulated Chinese Dragon with traveling serpentine wave segments */
const ScrollDragonSvg: React.FC = () => (
  <svg viewBox="0 0 180 84" className="scroll-dragon-svg" fill="none" aria-hidden="true">
    {/* Subtle Atmospheric Wind Swirls & Micro Clouds */}
    <g
      className="dragon-wind-swirls"
      stroke="var(--dragon-spine)"
      strokeOpacity="0.42"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M12 58 H32 C36 58, 36 53, 32 53 M18 63 H28 C31 63, 31 67, 28 67" />
      <path d="M46 21 H64 C68 21, 68 16, 64 16 M50 26 H60" />
      <path
        d="M95 14 C98 11, 103 11, 105 14 C108 13, 111 15, 110 18 L93 18 C91 16, 93 14, 95 14 Z"
        fill="var(--dragon-gold)"
        fillOpacity="0.48"
        stroke="none"
      />
      <path
        d="M148 64 H164 C168 64, 168 59, 164 59 M152 69 H162 C165 69, 165 73, 162 73"
      />
    </g>

    {/* Segment 3 (Trailing Wave): Flared Tail Plume + Rear Bend & Hind Claw */}
    <g className="dragon-seg-tail">
      <path
        d="M34 38 C24 34, 14 33, 6 38 C13 42, 16 45, 10 49 C20 50, 29 47, 36 41 Z"
        fill="var(--dragon-spine)"
      />
      <path
        d="M34 40 C26 39, 18 40, 12 43"
        stroke="var(--dragon-gold)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M52 54 L47 64 L41 68 L44 69 L48 66 L47 72 L50 72 L51 66 L56 69 L57 67 L53 63 L56 54 Z"
        fill="var(--dragon-limb)"
      />
    </g>

    {/* Segment 2 (Mid Wave): Undulating Body, Dorsal Spikes, Mid & Front Claws */}
    <g className="dragon-seg-mid">
      <g fill="var(--dragon-limb)">
        <path d="M84 48 L88 56 L95 57 L93 59 L88 58 L91 63 L88 63 L85 58 L81 60 L82 54 Z" />
        <path d="M126 53 L127 63 L121 67 L124 68 L128 65 L130 71 L133 70 L131 64 L137 66 L137 64 L131 61 L130 53 Z" />
        <path d="M139 42 L147 36 L149 29 L151 31 L149 36 L154 34 L154 37 L149 38 L151 43 L148 43 L145 39 L140 45 Z" />
      </g>

      <path
        d="M34 38 C46 32, 54 53, 69 51 C85 49, 89 29, 105 31 C120 33, 122 54, 136 50 C145 47, 146 34, 143 26
           L150 25 C154 37, 152 55, 137 59 C118 64, 113 41, 103 39 C93 38, 89 58, 70 60 C52 62, 43 42, 34 42 Z"
        fill="var(--dragon-gold)"
      />
      <path
        d="M35 42 C44 42, 53 60, 70 58 C88 56, 93 38, 103 39 C114 40, 119 61, 137 57 C148 54, 151 43, 150 32"
        stroke="var(--dragon-spine)"
        strokeOpacity="0.68"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M42 36 L44 31 L48 36 M54 44 L58 39 L60 46 M68 48 L72 42 L74 48
           M81 40 L84 33 L88 37 M94 30 L98 24 L102 29 M108 31 L114 27 L115 34
           M120 42 L126 39 L126 45 M133 48 L138 43 L139 49"
        fill="var(--dragon-spine)"
        stroke="var(--dragon-spine)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <g
        stroke="var(--dragon-scale)"
        strokeOpacity="0.55"
        strokeWidth="1.05"
        strokeLinecap="round"
      >
        <path d="M51 44 A4 4 0 0 1 56 47 M61 52 A4 4 0 0 1 67 52 M74 51 A4 4 0 0 1 79 47" />
        <path d="M89 37 A4 4 0 0 1 95 34 M101 34 A4 4 0 0 1 107 36 M114 42 A4 4 0 0 1 119 47 M126 51 A4 4 0 0 1 132 51" />
      </g>
    </g>

    {/* Segment 1 (Leading Wave): Crowned Head, Antlers, Whiskers & Fangs */}
    <g className="dragon-seg-head">
      <path
        d="M144 17 L135 7 L142 12 L140 5 L147 14 Z M140 20 L131 15 L138 22 Z"
        fill="var(--dragon-spine)"
      />
      <path
        d="M142 17 C148 13, 158 15, 164 19 C167 17, 170 19, 169 22 C168 25, 163 26, 158 25
           L164 31 C160 34, 152 33, 147 29 L142 26 Z"
        fill="var(--dragon-gold)"
      />
      <polygon points="159,25 161,28 163,25" fill="#fffaf0" />
      <polygon points="157,30 159,27 161,30" fill="#fffaf0" />
      <ellipse cx="154" cy="20" rx="2.3" ry="1.5" transform="rotate(-12 154 20)" fill="#fffaf0" />
      <circle cx="154.5" cy="20" r="1.05" fill="#4f4a34" />
      <path
        d="M159 19 C169 15, 174 10, 166 7 M153 26 C145 31, 138 33, 131 30"
        stroke="var(--dragon-limb)"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="dragon-whisker-flow"
      />
    </g>
  </svg>
);

export const GlobalScrollStage3D: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const dragonRef = useRef<HTMLDivElement>(null);
  const dragonFlipRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const planePairs: Array<{ el: HTMLElement; spec: PlaneMotionSpec }> = [];

    if (stageRef.current) {
      const nodes = Array.from(
        stageRef.current.querySelectorAll<HTMLElement>('.stage-plane')
      );
      for (const el of nodes) {
        const key = Array.from(el.classList).find((cls: string) => cls in PLANE_SPECS);
        if (key) {
          planePairs.push({ el, spec: PLANE_SPECS[key] });
        }
      }
    }

    if (reduced) {
      const syncProgress = () => {
        const vw =
          progressRef.current?.parentElement?.clientWidth ||
          document.documentElement.clientWidth ||
          1200;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - document.documentElement.clientHeight
        );
        const rawProgress = window.scrollY >= maxScroll - 2 ? 1 : window.scrollY / maxScroll;
        const docProgress = Math.min(1, Math.max(0, rawProgress));
        const dw = dragonRef.current?.offsetWidth || 78;
        const dx = 2 + docProgress * Math.max(0, vw - dw * 0.94 - 4);
        if (progressRef.current) {
          const trail = docProgress >= 0.998 ? 1 : Math.min(1, (dx + dw * 0.72) / Math.max(1, vw));
          progressRef.current.style.transform = `scaleX(${trail.toFixed(4)})`;
        }
        if (dragonRef.current) {
          dragonRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
        }
      };
      syncProgress();
      window.addEventListener('scroll', syncProgress, { passive: true });
      return () => window.removeEventListener('scroll', syncProgress);
    }

    let rafId = 0;
    let smoothScroll = window.scrollY;
    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let smoothSpeedNorm = 0;
    let smoothPitch = 0;
    let dragonWavePhase = 0;
    let dragonX = -1;
    let facing = 1;
    let prevTime = performance.now();
    const startTime = prevTime;

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - prevTime) / 1000, 0.004), 0.05);
      prevTime = now;

      const targetScroll = window.scrollY;
      const scrollDy = targetScroll - lastScrollY;
      lastScrollY = targetScroll;

      // Double-damped scroll velocity prevents jerky frame spikes while keeping scroll responsiveness
      const instVel = Math.max(-2400, Math.min(2400, scrollDy / dt));
      scrollVel += (instVel - scrollVel) * Math.min(1, dt * 6.5);
      if (Math.abs(scrollVel) < 3 && Math.abs(instVel) < 1) {
        scrollVel = 0;
      }

      if (scrollVel > 110) facing = 1;
      else if (scrollVel < -110) facing = -1;

      smoothScroll += (targetScroll - smoothScroll) * Math.min(1, dt * 7.5);
      if (Math.abs(targetScroll - smoothScroll) < 0.05) {
        smoothScroll = targetScroll;
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - document.documentElement.clientHeight
      );
      const rawProgress = smoothScroll >= maxScroll - 2 ? 1 : smoothScroll / maxScroll;
      const docProgress = Math.min(1, Math.max(0, rawProgress));
      const t = (now - startTime) * 0.001;
      const vh = document.documentElement.clientHeight || window.innerHeight || 900;
      const vw =
        progressRef.current?.parentElement?.clientWidth ||
        document.documentElement.clientWidth ||
        1200;

      // Monotonic phase integration eliminates time-dilation jitter when speed fluctuates
      const targetSpeedNorm = Math.min(1, Math.abs(scrollVel) / 1400);
      smoothSpeedNorm += (targetSpeedNorm - smoothSpeedNorm) * Math.min(1, dt * 4.5);
      dragonWavePhase += dt * (2.5 + smoothSpeedNorm * 3.8);

      const dw = dragonRef.current?.offsetWidth || 78;
      const targetDragonX = 2 + docProgress * Math.max(0, vw - dw * 0.94 - 4);
      if (dragonX < 0) dragonX = targetDragonX;
      else dragonX += (targetDragonX - dragonX) * Math.min(1, dt * 10);

      if (progressRef.current) {
        const trailEdge = docProgress >= 0.996 && Math.abs(targetDragonX - dragonX) < 3
          ? 1
          : Math.min(1, Math.max(0, (dragonX + dw * 0.72) / Math.max(1, vw)));
        progressRef.current.style.transform = `scaleX(${trailEdge.toFixed(4)})`;
      }

      if (dragonRef.current) {
        const waveAmpY = 3.2 + smoothSpeedNorm * 3.4;
        const soarWaveY = Math.sin(dragonWavePhase) * waveAmpY;
        const waveSlopePitch = Math.cos(dragonWavePhase) * (3.2 + smoothSpeedNorm * 3.5);
        smoothPitch += (waveSlopePitch - smoothPitch) * Math.min(1, dt * 6);

        dragonRef.current.style.transform =
          `translate3d(${dragonX.toFixed(1)}px, ${soarWaveY.toFixed(1)}px, 0) rotate(${smoothPitch.toFixed(1)}deg)`;

        // Traveling sine wave through head -> mid -> tail segments (no stiff cutout feel)
        const headWaveRot = Math.sin(dragonWavePhase + 0.7) * (2.5 + smoothSpeedNorm * 2.5);
        const midWaveY = Math.sin(dragonWavePhase - 0.5) * (1.2 + smoothSpeedNorm * 1.4);
        const tailWaveRot = Math.sin(dragonWavePhase - 1.7) * (6 + smoothSpeedNorm * 6);

        dragonRef.current.style.setProperty('--dw-head-rot', `${headWaveRot.toFixed(2)}deg`);
        dragonRef.current.style.setProperty('--dw-mid-y', `${midWaveY.toFixed(2)}px`);
        dragonRef.current.style.setProperty('--dw-tail-rot', `${tailWaveRot.toFixed(2)}deg`);
      }

      if (dragonFlipRef.current) {
        dragonFlipRef.current.style.transform = `scaleX(${facing})`;
      }

      if (waveRef.current) {
        const wx = Math.sin(docProgress * Math.PI) * -3.5;
        const wy = (docProgress - 0.5) * 4;
        const wScale = 1 + Math.sin(docProgress * Math.PI) * 0.04;
        waveRef.current.style.transform = `translate3d(${wx.toFixed(2)}%, ${wy.toFixed(2)}%, 0) scale(${wScale.toFixed(3)})`;
      }

      if (vw > 1180) {
        for (const { el, spec } of planePairs) {
          const relScroll = (el.offsetTop - smoothScroll - vh * 0.42) / (vh * 0.95);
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
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      {/* Crimson Red Hairline Trail + Articulated Wave Dragon Scroll Runner */}
      <div className="scroll-progress-rail" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-fill" />
        <div ref={dragonRef} className="scroll-dragon-runner">
          <div ref={dragonFlipRef} className="scroll-dragon-flip">
            <ScrollDragonSvg />
          </div>
        </div>
      </div>

      {/* Fixed Viewport Ambient Radial Backdrop */}
      <div className="stage-peach-backdrop" aria-hidden="true">
        <div ref={waveRef} className="stage-peach-wave" />
      </div>

      {/* Full-Height 3D Scroll Diorama Layer (Evenly Spaced Across All Sections) */}
      <div ref={stageRef} className="global-scroll-stage-3d" aria-hidden="true">

        {/* Far Depth Layer: Drifting Auspicious Clouds & Starbursts */}
        <div className="stage-plane stage-cloud-top-left">
          <AuspiciousCloudMotif size={150} />
        </div>
        <div className="stage-plane stage-cloud-mid-right">
          <AuspiciousCloudMotif size={170} />
        </div>
        <div className="stage-plane stage-cloud-low-left">
          <AuspiciousCloudMotif size={140} />
        </div>

        {/* Mid-Depth Perimeter: Rotating Octagons, Endless Knots, Bamboo & Lucky Coins */}
        <div className="stage-plane stage-octagon-left">
          <OctagonFrameMotif size={135} />
        </div>
        <div className="stage-plane stage-octagon-right">
          <OctagonFrameMotif size={150} />
        </div>

        <div className="stage-plane stage-bamboo-left">
          <BambooStalkMotif size={64} />
        </div>
        <div className="stage-plane stage-bamboo-right">
          <BambooStalkMotif size={68} />
        </div>

        <div className="stage-plane stage-knot-left">
          <EndlessKnotMotif size={78} />
        </div>
        <div className="stage-plane stage-knot-right">
          <EndlessKnotMotif size={72} />
        </div>

        <div className="stage-plane stage-coins-left">
          <LuckyCoinsMotif size={130} />
        </div>
        <div className="stage-plane stage-starburst-right">
          <StarburstMotif size={110} />
        </div>
        <div className="stage-plane stage-rosette-low-right">
          <PlumRosetteMotif size={76} />
        </div>
      </div>
    </>
  );
};
