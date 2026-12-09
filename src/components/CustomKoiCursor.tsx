import React, { useEffect, useRef, useState } from 'react';
import './CustomKoiCursor.css';

export type KoiCursorState = 'default' | 'hover' | 'select' | 'text' | 'loading';

function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function clamp(val: number, min: number, max: number): number {
  return val < min ? min : val > max ? max : val;
}

function resolveCursorState(
  target: EventTarget | null,
  isPressed: boolean
): KoiCursorState {
  const introPhase = document.documentElement.getAttribute('data-intro');
  if (introPhase === 'transforming') {
    return 'loading';
  }
  if (introPhase === 'hold') {
    return isPressed ? 'select' : 'hover';
  }

  const el = target instanceof Element ? target : null;
  if (el?.closest('[aria-busy="true"], [data-cursor="loading"]')) {
    return 'loading';
  }

  if (isPressed) {
    return 'select';
  }

  if (
    el?.closest(
      'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"], [data-cursor="text"]'
    )
  ) {
    return 'text';
  }

  if (
    el?.closest(
      'a, button, select, [role="button"], [role="tab"], [role="option"], summary, label[for]'
    )
  ) {
    return 'hover';
  }

  return 'default';
}

/** Articulated vivid Chinese Koi SVG with Kohaku vermilion markings, gold body, jade fins & live hinged joints */
const LiveKoiArt: React.FC<{ variant?: 'kohaku' | 'jade' }> = ({
  variant = 'kohaku',
}) => {
  const isJade = variant === 'jade';
  const bodyColor = isJade ? 'var(--koi-jade-body)' : 'var(--koi-gold-body)';
  const headCapColor = isJade ? 'var(--koi-jade-deep)' : 'var(--koi-gold-deep)';
  const patchColor = isJade ? 'var(--koi-gold-deep)' : 'var(--koi-vermilion)';
  const finColor = isJade ? 'var(--koi-gold-body)' : 'var(--koi-jade)';
  const finEdge = isJade ? 'var(--koi-jade-deep)' : 'var(--koi-vermilion-soft)';

  return (
    <g>
      {/* Articulated Rear Peduncle + Forked Tail Fin (sculls smoothly from tail wrist) */}
      <g className="koi-joint-tail">
        {/* Ventral / Anal Fins */}
        <path
          d="M42 52 C37 60, 38 68, 45 71 C47 64, 48 58, 45 52 Z"
          fill={finColor}
          stroke={finEdge}
          strokeWidth="0.9"
        />
        <path
          d="M55 46 C61 50, 66 56, 65 62 C60 58, 56 54, 53 49 Z"
          fill={finColor}
          stroke={finEdge}
          strokeWidth="0.9"
        />

        {/* Flowed Caudal Tail Fin with warm fin rays */}
        <path
          d="M54 61 C52 72, 42 78, 33 81 C43 83, 53 81, 58 76
             C61 85, 59 93, 51 98 C62 93, 69 83, 67 72 C65 66, 60 61, 54 61 Z"
          fill={finColor}
          stroke={headCapColor}
          strokeOpacity="0.6"
          strokeWidth="0.9"
        />
        <path
          d="M57 65 C51 73, 45 77, 39 80 M59 67 C62 76, 61 85, 55 92 M62 67 C66 75, 65 82, 61 87"
          stroke={headCapColor}
          strokeOpacity="0.58"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
      </g>

      {/* Live Feathering Pectoral Fins */}
      <g className="koi-joint-pec-r">
        <path
          d="M36 27 C46 19, 57 18, 64 24 C55 29, 47 32, 38 30 Z"
          fill={finColor}
          stroke={headCapColor}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path
          d="M39 27 C47 23, 54 22, 59 24"
          stroke={patchColor}
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>

      <g className="koi-joint-pec-l">
        <path
          d="M27 38 C19 46, 19 57, 28 61 C32 53, 33 45, 31 39 Z"
          fill={finColor}
          stroke={headCapColor}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path
          d="M28 41 C24 47, 24 53, 27 57"
          stroke={patchColor}
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>

      {/* Main Supple Body + Dorsal Fin */}
      <g className="koi-joint-body">
        {/* Flowing Dorsal Spine */}
        <path
          d="M36 28 C49 28, 60 36, 62 50 C55 46, 47 41, 40 34 Z"
          fill={finColor}
          stroke={headCapColor}
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />

        {/* Koi Torso Silhouette */}
        <path
          d="M17 17 C24 13, 35 19, 44 30 C54 42, 60 55, 56 66 C52 68, 48 63, 44 55
             C37 44, 27 37, 21 31 C14 25, 13 19, 17 17 Z"
          fill={bodyColor}
        />

        {/* Vivid Kohaku Vermilion Markings across Shoulder & Mid-Back */}
        <path
          d="M25 22 C31 20, 38 25, 43 32 C39 36, 33 36, 28 32 C24 29, 23 24, 25 22 Z"
          fill={patchColor}
          fillOpacity="0.88"
        />
        <path
          d="M44 41 C49 42, 54 48, 55 56 C50 56, 46 52, 43 46 Z"
          fill={patchColor}
          fillOpacity="0.85"
        />

        {/* Delicate Staggered Crescent Scales */}
        <g
          stroke={headCapColor}
          strokeOpacity="0.55"
          strokeWidth="1.05"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M29 29 A4 4 0 0 1 35 30 M34 34 A4 4 0 0 1 40 35 M39 39 A4 4 0 0 1 45 40" />
          <path d="M35 26 A4 4 0 0 1 41 28 M40 31 A4 4 0 0 1 46 33 M45 37 A4 4 0 0 1 51 39" />
          <path d="M44 45 A3.8 3.8 0 0 1 50 47 M48 51 A3.5 3.5 0 0 1 54 53 M50 57 A3.2 3.2 0 0 1 55 59" />
        </g>

        {/* Gold Head Cap + Tancho Vermilion Crown Spot + Gill Curve */}
        <path
          d="M15 15 C20 12, 29 15, 34 22 C30 27, 25 30, 19 29 C13 24, 12 18, 15 15 Z"
          fill={headCapColor}
        />
        <ellipse
          cx="22"
          cy="19"
          rx="4.2"
          ry="3.1"
          transform="rotate(28 22 19)"
          fill={patchColor}
          fillOpacity="0.92"
        />
        <path
          d="M21 29 C26 28, 31 25, 34 21"
          stroke="var(--koi-cream)"
          strokeOpacity="0.78"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Crisp Eye & Live Whisker Barbels */}
        <circle cx="20" cy="23" r="2.4" fill="var(--koi-cream)" />
        <circle cx="20" cy="23" r="1.25" fill={patchColor} />

        <path
          d="M19 14 C23 10, 29 11, 33 13"
          className="koi-barbel"
          stroke={patchColor}
          strokeWidth="1.45"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M13 21 C11 26, 13 31, 15 34"
          className="koi-barbel"
          stroke={patchColor}
          strokeWidth="1.45"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </g>
  );
};

/** Vertical Vivid Koi I-Beam matching koi_cursor_text_i_beam */
const TextIBeamKoi: React.FC = () => (
  <svg viewBox="0 0 80 100" className="koi-svg koi-svg-text" fill="none" aria-hidden="true">
    {/* Top & Bottom Serif Flourishes */}
    <path
      d="M34 15 L14 15 C10 15, 9 10, 13 9 C16 8, 17 12, 14 13
         M34 18 L18 18 C14 18, 13 23, 17 24 C20 25, 21 21, 18 20
         M46 15 L66 15 C70 15, 71 10, 67 9 C64 8, 63 12, 66 13
         M46 18 L62 18 C66 18, 67 23, 63 24 C60 25, 59 21, 62 20"
      stroke="var(--koi-vermilion)"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <path
      d="M28 86 L12 86 C9 86, 8 90, 12 91 C14 91, 15 88, 13 87
         M52 86 L68 86 C71 86, 72 90, 68 91 C66 91, 65 88, 67 87"
      stroke="var(--koi-gold-deep)"
      strokeWidth="1.7"
      strokeLinecap="round"
    />

    {/* Live Feathering Side Fins & Tail */}
    <path d="M33 32 C22 33, 18 40, 21 45 C27 42, 31 39, 34 36 Z" fill="var(--koi-jade)" />
    <path d="M47 32 C58 33, 62 40, 59 45 C53 42, 49 39, 46 36 Z" fill="var(--koi-jade)" />
    <path d="M34 55 C28 58, 28 64, 32 67 C35 64, 36 60, 36 56 Z" fill="var(--koi-jade)" />
    <path d="M46 55 C52 58, 52 64, 48 67 C45 64, 44 60, 44 56 Z" fill="var(--koi-jade)" />

    <path
      d="M36 72 C32 80, 26 84, 21 86 C29 87, 36 84, 40 78 C44 84, 51 87, 59 86 C54 84, 48 80, 44 72 Z"
      fill="var(--koi-jade)"
    />

    {/* Straight Vertical Koi Torso + Vermilion Kohaku Pattern */}
    <path
      d="M40 12 C47 13, 50 22, 49 36 C48 52, 46 64, 43 74 L37 74 C34 64, 32 52, 31 36 C30 22, 33 13, 40 12 Z"
      fill="var(--koi-gold-body)"
    />
    <path
      d="M40 12 C45 12, 48 18, 47 26 C42 29, 38 29, 33 26 C32 18, 35 12, 40 12 Z"
      fill="var(--koi-gold-deep)"
    />
    <ellipse cx="40" cy="18" rx="4" ry="3.2" fill="var(--koi-vermilion)" />
    <path d="M34 34 C38 31, 45 33, 46 41 C41 43, 35 41, 34 34 Z" fill="var(--koi-vermilion)" fillOpacity="0.88" />
    <path d="M40 30 C44 38, 44 48, 40 55 C38 47, 38 36, 40 30 Z" fill="var(--koi-jade)" />

    <g stroke="var(--koi-gold-deep)" strokeOpacity="0.55" strokeWidth="1.05" strokeLinecap="round">
      <path d="M35 34 A3.5 3.5 0 0 1 41 34 M35 42 A3.5 3.5 0 0 1 41 42 M36 50 A3.5 3.5 0 0 1 42 50 M37 58 A3 3 0 0 1 43 58 M37 66 A2.8 2.8 0 0 1 42 66" />
    </g>
    <circle cx="36" cy="21" r="2.1" fill="var(--koi-cream)" />
    <circle cx="36" cy="21" r="1.1" fill="var(--koi-vermilion)" />
  </svg>
);

/** Vertical S-curved Koi SVG matching swim-up / swim-down water-wake reference */
const SwimKoiArt: React.FC<{ direction: 'up' | 'down' }> = ({ direction }) => (
  <svg viewBox="0 0 100 112" className="koi-svg koi-svg-swim" fill="none" aria-hidden="true">
    <g transform={direction === 'down' ? 'translate(0, 112) scale(1, -1)' : undefined}>
      {/* Animated Water Current & Swirl Wake Streams Flanking & Trailing the Koi */}
      <g
        className="koi-wake-streams"
        stroke="var(--koi-gold-deep)"
        strokeOpacity="0.55"
        strokeWidth="1.45"
        strokeLinecap="round"
        fill="none"
      >
        <path
          d="M28 40 C24 51, 31 61, 27 72 C25 77, 20 75, 23 70"
          className="koi-wake-line"
        />
        <path
          d="M21 47 C18 57, 23 68, 19 80"
          className="koi-wake-line koi-wake-delayed"
        />
        <path
          d="M72 40 C76 51, 69 61, 73 72 C75 77, 80 75, 77 70"
          className="koi-wake-line"
        />
        <path
          d="M79 47 C82 57, 77 68, 81 80"
          className="koi-wake-line koi-wake-delayed"
        />
        <path
          d="M36 86 C33 95, 38 102, 33 107 C29 109, 26 105, 30 103"
          className="koi-wake-line"
        />
        <path
          d="M66 85 C69 94, 65 101, 69 106"
          className="koi-wake-line koi-wake-delayed"
        />
        {/* Decorative Cloud-Ripple Accents */}
        <path
          d="M11 76 C14 73, 19 73, 21 76 C23 76, 25 78, 22 79 L12 79 Z"
          fill="var(--koi-gold-body)"
          fillOpacity="0.4"
          stroke="none"
        />
        <path
          d="M77 83 C80 80, 85 80, 87 83 C89 83, 91 85, 88 86 L78 86 Z"
          fill="var(--koi-gold-body)"
          fillOpacity="0.4"
          stroke="none"
        />
      </g>

      {/* Articulated Lower Body Ventral Fins + Forked Tail Fin */}
      <g className="koi-swim-tail">
        <path
          d="M42 58 C35 62, 33 70, 36 75 C40 72, 43 66, 44 60 Z"
          fill="var(--koi-jade)"
          stroke="var(--koi-gold-deep)"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        <path
          d="M57 57 C64 61, 66 69, 63 74 C59 71, 57 66, 55 59 Z"
          fill="var(--koi-jade)"
          stroke="var(--koi-gold-deep)"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        {/* Bilobed Flowing Tail Fin */}
        <path
          d="M47 72 C41 82, 37 93, 42 105 C47 98, 50 91, 53 86 C58 92, 65 97, 73 96 C68 87, 62 78, 55 72 Z"
          fill="var(--koi-jade)"
          stroke="var(--koi-gold-deep)"
          strokeOpacity="0.62"
          strokeWidth="0.95"
        />
        <path
          d="M49 76 C45 84, 43 92, 44 99 M52 76 C54 83, 57 88, 63 92 M54 75 C59 81, 64 87, 69 92"
          stroke="var(--koi-gold-deep)"
          strokeOpacity="0.6"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
      </g>

      {/* Live Feathering Pectoral Fins */}
      <g className="koi-swim-pec-l">
        <path
          d="M38 30 C25 31, 18 39, 21 48 C28 45, 34 40, 38 35 Z"
          fill="var(--koi-jade)"
          stroke="var(--koi-gold-deep)"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path
          d="M36 33 C29 36, 25 40, 23 45"
          stroke="var(--koi-vermilion)"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>

      <g className="koi-swim-pec-r">
        <path
          d="M62 30 C75 31, 82 39, 79 48 C72 45, 66 40, 62 35 Z"
          fill="var(--koi-jade)"
          stroke="var(--koi-gold-deep)"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path
          d="M64 33 C71 36, 75 40, 77 45"
          stroke="var(--koi-vermilion)"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>

      {/* Main S-Curved Torso + Kohaku Markings + Dorsal Ridge */}
      <g className="koi-swim-body">
        <path
          d="M50 8 C57 9, 63 17, 63 29 C63 42, 60 54, 56 65 C55 69, 54 73, 52 74 L47 74 C44 68, 43 59, 40 48 C36 36, 36 25, 39 17 C42 11, 46 8, 50 8 Z"
          fill="var(--koi-gold-body)"
        />
        {/* Kohaku Vermilion Markings */}
        <path
          d="M40 28 C46 26, 54 29, 56 37 C50 39, 43 37, 40 33 Z"
          fill="var(--koi-vermilion)"
          fillOpacity="0.88"
        />
        <path
          d="M44 48 C50 48, 55 52, 55 59 C49 60, 45 56, 44 51 Z"
          fill="var(--koi-vermilion)"
          fillOpacity="0.84"
        />
        {/* Sinuous Dorsal Fin */}
        <path
          d="M52 29 C62 36, 62 50, 57 62 C55 52, 53 40, 50 31 Z"
          fill="var(--koi-jade)"
          stroke="var(--koi-gold-deep)"
          strokeOpacity="0.58"
          strokeWidth="0.9"
        />
        {/* Crescent Scales */}
        <g
          stroke="var(--koi-gold-deep)"
          strokeOpacity="0.55"
          strokeWidth="1.05"
          strokeLinecap="round"
        >
          <path d="M43 32 A3.8 3.8 0 0 1 49 32 M42 40 A3.8 3.8 0 0 1 48 40 M44 47 A3.6 3.6 0 0 1 50 47 M46 55 A3.4 3.4 0 0 1 52 55 M47 63 A3.2 3.2 0 0 1 52 63" />
          <path d="M48 36 A3.8 3.8 0 0 1 54 36 M48 44 A3.8 3.8 0 0 1 54 44 M49 52 A3.5 3.5 0 0 1 55 52 M49 60 A3.2 3.2 0 0 1 54 60" />
        </g>
        {/* Golden Head Cap + Tancho Vermilion Spot + Gill Arc */}
        <path
          d="M50 8 C56 8, 61 15, 61 24 C55 27, 45 27, 39 24 C39 15, 44 8, 50 8 Z"
          fill="var(--koi-gold-deep)"
        />
        <ellipse cx="50" cy="16" rx="4.5" ry="3.2" fill="var(--koi-vermilion)" fillOpacity="0.92" />
        <path
          d="M40 22 C44 26, 56 26, 60 22"
          stroke="var(--koi-cream)"
          strokeOpacity="0.72"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Eye & Twin Sweeping Barbels */}
        <circle cx="44" cy="17.5" r="2.2" fill="var(--koi-cream)" />
        <circle cx="44" cy="17.5" r="1.15" fill="var(--koi-vermilion)" />
        <path
          d="M41 13 C36 15, 33 19, 28 18"
          stroke="var(--koi-vermilion)"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <path
          d="M59 13 C64 15, 67 19, 72 18"
          stroke="var(--koi-vermilion)"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      </g>
    </g>
  </svg>
);

const TRAIL_KANJI = [
  '創',
  '新',
  '火',
  '燈',
  '夢',
  '想',
  '道',
  '途',
  '勇',
  '氣',
  '光',
  '明',
  '智',
  '慧',
  '起',
  '點',
] as const;

const TRAIL_POOL_SIZE = 28;
const TRAIL_SPAWN_DISTANCE_PX = 22;
const TRAIL_LIFETIME_MS = 760;

interface TrailGlyphState {
  active: boolean;
  x0: number;
  y0: number;
  vx: number;
  vy: number;
  rot: number;
  bornAt: number;
}

export const CustomKoiCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorState, setCursorState] = useState<KoiCursorState>('default');
  const [scrollDir, setScrollDir] = useState<'idle' | 'up' | 'down'>('idle');

  const nodeRef = useRef<HTMLDivElement | null>(null);
  const bodyRotRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100, prevX: -100, prevY: -100 });
  const swimRef = useRef({
    tiltDeg: 0,
    targetTiltDeg: 0,
    scrollVel: 0,
    lastScrollDirTime: 0,
    phase: 0,
    speed: 0,
    hasMoved: false,
  });
  const pressedRef = useRef(false);
  const targetRef = useRef<EventTarget | null>(null);
  const stateRef = useRef<KoiCursorState>('default');
  const scrollDirRef = useRef<'idle' | 'up' | 'down'>('idle');
  const trailSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const trailStateRef = useRef<TrailGlyphState[]>(
    Array.from({ length: TRAIL_POOL_SIZE }, () => ({
      active: false,
      x0: 0,
      y0: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      bornAt: 0,
    }))
  );
  const trailMetaRef = useRef({
    lastX: -100,
    lastY: -100,
    slotIdx: 0,
    kanjiIdx: 0,
  });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncCapability = () => setEnabled(finePointer.matches);
    syncCapability();
    finePointer.addEventListener('change', syncCapability);
    return () => finePointer.removeEventListener('change', syncCapability);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-koi-cursor');
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;

    const updateState = () => {
      const next = resolveCursorState(targetRef.current, pressedRef.current);
      if (next !== stateRef.current) {
        stateRef.current = next;
        setCursorState(next);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.004), 0.05);
      lastTime = now;

      const curScrollY = window.scrollY;
      const scrollDy = curScrollY - lastScrollY;
      lastScrollY = curScrollY;

      if (!document.hidden && nodeRef.current && bodyRotRef.current && swimRef.current.hasMoved) {
        const { x, y } = posRef.current;
        nodeRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        if (!prefersReduced) {
          // Track smooth scroll velocity (px/s) for vertical swim pose & wake speed
          const instScrollVel = clamp(scrollDy / dt, -3600, 3600);
          const scrollLerp = Math.abs(instScrollVel) > 10 ? Math.min(1, dt * 12) : Math.min(1, dt * 5.8);
          swimRef.current.scrollVel += (instScrollVel - swimRef.current.scrollVel) * scrollLerp;
          if (Math.abs(swimRef.current.scrollVel) < 6 && Math.abs(instScrollVel) < 1) {
            swimRef.current.scrollVel = 0;
          }

          const absScrollVel = Math.abs(swimRef.current.scrollVel);
          const scrollMag = Math.min(1, absScrollVel / 1350);

          const state = stateRef.current;
          const canSwimVertically =
            !pressedRef.current && state !== 'text' && state !== 'loading';

          if (canSwimVertically && absScrollVel > 32) {
            const nextDir: 'up' | 'down' = swimRef.current.scrollVel > 0 ? 'down' : 'up';
            swimRef.current.lastScrollDirTime = now;
            if (scrollDirRef.current !== nextDir) {
              scrollDirRef.current = nextDir;
              setScrollDir(nextDir);
            }
          } else if (
            scrollDirRef.current !== 'idle' &&
            (!canSwimVertically || (absScrollVel < 16 && now - swimRef.current.lastScrollDirTime > 150))
          ) {
            scrollDirRef.current = 'idle';
            setScrollDir('idle');
          }

          // Decay pointer swim velocity smoothly back to relaxed idle rhythm
          swimRef.current.speed *= Math.max(0, 1 - dt * 5.2);
          swimRef.current.targetTiltDeg *= Math.max(0, 1 - dt * 4.0);
          swimRef.current.tiltDeg +=
            (swimRef.current.targetTiltDeg - swimRef.current.tiltDeg) * Math.min(1, dt * 10);

          const activeVerticalSwim = scrollDirRef.current !== 'idle';
          const combinedSpeed = swimRef.current.speed + absScrollVel * 0.55;
          const beatRate = activeVerticalSwim
            ? 6.4 + Math.min(absScrollVel * 0.0085, 12.5)
            : 4.2 + Math.min(combinedSpeed * 0.012, 8.5);
          swimRef.current.phase += dt * beatRate;

          if (activeVerticalSwim) {
            const dirSign = scrollDirRef.current === 'down' ? 1 : -1;
            const swimRock = Math.sin(swimRef.current.phase) * (5 + 5.5 * scrollMag);
            const glideStrideY = dirSign * Math.sin(swimRef.current.phase) * (1.8 + 2.8 * scrollMag);
            const glideStrideX = Math.cos(swimRef.current.phase * 0.5) * (1.4 + 2 * scrollMag);

            bodyRotRef.current.style.transform = `translate3d(${glideStrideX.toFixed(2)}px, ${glideStrideY.toFixed(2)}px, 0) rotate(${swimRock.toFixed(2)}deg)`;

            const swimTailAmp = 9 + 11 * scrollMag;
            const swimPecAmp = 8 + 8 * scrollMag;
            nodeRef.current.style.setProperty(
              '--koi-tail-angle',
              `${(Math.sin(swimRef.current.phase) * swimTailAmp).toFixed(2)}deg`
            );
            nodeRef.current.style.setProperty(
              '--koi-pec-angle',
              `${(Math.cos(swimRef.current.phase * 0.9) * swimPecAmp).toFixed(2)}deg`
            );
            nodeRef.current.style.setProperty(
              '--koi-wake-duration',
              `${(1.05 - scrollMag * 0.65).toFixed(2)}s`
            );
          } else {
            const isDirectionalState = state === 'default' || state === 'hover';
            const idleSway = isDirectionalState ? Math.sin(swimRef.current.phase * 0.65) * 3.8 : 0;
            const bankTilt = isDirectionalState ? swimRef.current.tiltDeg : 0;

            bodyRotRef.current.style.transform = `rotate(${(bankTilt + idleSway).toFixed(2)}deg)`;

            const tailAmp = 7.5 + Math.min(swimRef.current.speed * 0.015, 7);
            const pecAmp = 7;
            nodeRef.current.style.setProperty(
              '--koi-tail-angle',
              `${(Math.sin(swimRef.current.phase) * tailAmp).toFixed(2)}deg`
            );
            nodeRef.current.style.setProperty(
              '--koi-pec-angle',
              `${(Math.cos(swimRef.current.phase * 0.85) * pecAmp).toFixed(2)}deg`
            );
          }
        }
      }

      // Animate fading Chinese calligraphy trail characters behind cursor
      if (!document.hidden && !prefersReduced) {
        const states = trailStateRef.current;
        const spans = trailSpanRefs.current;
        for (let i = 0; i < TRAIL_POOL_SIZE; i++) {
          const item = states[i];
          if (!item.active) continue;
          const span = spans[i];
          if (!span) continue;
          const progress = (now - item.bornAt) / TRAIL_LIFETIME_MS;
          if (progress >= 1) {
            item.active = false;
            span.style.opacity = '0';
          } else {
            const alpha = Math.pow(1 - progress, 1.45) * 0.76;
            const scale = 1 - progress * 0.28;
            const px = item.x0 + item.vx * progress;
            const py = item.y0 + item.vy * progress;
            span.style.opacity = alpha.toFixed(3);
            span.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${item.rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const x = e.clientX;
      const y = e.clientY;

      if (!swimRef.current.hasMoved) {
        posRef.current = { x, y, prevX: x, prevY: y };
        trailMetaRef.current.lastX = x;
        trailMetaRef.current.lastY = y;
        swimRef.current.hasMoved = true;
        // Snap DOM position immediately BEFORE showing so cursor never flashes at (0,0)
        if (nodeRef.current) {
          nodeRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
      } else {
        const dx = x - posRef.current.x;
        const dy = y - posRef.current.y;
        const step = Math.hypot(dx, dy);
        if (step > 1.5) {
          swimRef.current.speed = Math.min(900, swimRef.current.speed * 0.6 + step * 18);
          // Natural tilt around default -135deg snout orientation without ever rotating upside down
          const moveAngle = Math.atan2(dy, dx);
          const defaultSnoutAngle = -Math.PI * 0.75; // upper-left
          const relDiff = normalizeAngle(moveAngle - defaultSnoutAngle);
          swimRef.current.targetTiltDeg = clamp((relDiff * 180) / Math.PI * 0.24, -22, 22);
        }
        posRef.current.prevX = posRef.current.x;
        posRef.current.prevY = posRef.current.y;
        posRef.current.x = x;
        posRef.current.y = y;

        // Emit Chinese character trail when pointer advances smoothly along canvas
        if (!prefersReduced) {
          const meta = trailMetaRef.current;
          const tdx = x - meta.lastX;
          const tdy = y - meta.lastY;
          const dist = Math.hypot(tdx, tdy);
          if (dist >= TRAIL_SPAWN_DISTANCE_PX) {
            const ux = tdx / dist;
            const uy = tdy / dist;
            const slot = meta.slotIdx % TRAIL_POOL_SIZE;
            meta.slotIdx += 1;
            const kanji = TRAIL_KANJI[meta.kanjiIdx % TRAIL_KANJI.length];
            meta.kanjiIdx += 1;

            const sway = (meta.kanjiIdx % 2 === 0 ? 1 : -1) * 7;
            const item = trailStateRef.current[slot];
            item.active = true;
            item.x0 = x - ux * 16 + -uy * sway;
            item.y0 = y - uy * 16 + ux * sway;
            item.vx = -ux * 10 + -uy * (sway * 0.8);
            item.vy = -uy * 10 + 9;
            item.rot = clamp((Math.atan2(dy, dx) * 180) / Math.PI * 0.12, -14, 14);
            item.bornAt = performance.now();

            const span = trailSpanRefs.current[slot];
            if (span) {
              span.textContent = kanji;
            }

            meta.lastX = x;
            meta.lastY = y;
          }
        }
      }

      targetRef.current = e.target;
      document.documentElement.classList.add('has-koi-cursor');
      setVisible(true);
      updateState();
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedRef.current = true;
      targetRef.current = e.target;
      updateState();
    };

    const onPointerUp = (e: PointerEvent) => {
      pressedRef.current = false;
      targetRef.current = e.target;
      updateState();
    };

    const onScrollSync = () => {
      if (!swimRef.current.hasMoved) return;
      const hit = document.elementFromPoint(posRef.current.x, posRef.current.y);
      if (hit) {
        targetRef.current = hit;
        updateState();
      }
    };

    const onPointerLeave = () => {
      pressedRef.current = false;
      setVisible(false);
    };

    const observer = new MutationObserver(updateState);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-intro'],
    });
    if (document.body) {
      observer.observe(document.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ['aria-busy', 'data-cursor'],
      });
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScrollSync, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.documentElement.classList.remove('has-koi-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('scroll', onScrollSync);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isVerticalSwim =
    scrollDir !== 'idle' &&
    cursorState !== 'select' &&
    cursorState !== 'text' &&
    cursorState !== 'loading';

  return (
    <>
      <div className="koi-trail-layer" aria-hidden="true">
        {Array.from({ length: TRAIL_POOL_SIZE }, (_, idx) => (
          <span
            key={idx}
            ref={(el) => {
              trailSpanRefs.current[idx] = el;
            }}
            className="koi-trail-glyph"
          />
        ))}
      </div>

      <div
        ref={nodeRef}
        className={`koi-cursor koi-state-${cursorState} ${isVerticalSwim ? `koi-swim-vertical koi-swim-${scrollDir}` : ''} ${visible ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        <div ref={bodyRotRef} className="koi-swim-pivot">
        {isVerticalSwim && <SwimKoiArt direction={scrollDir} />}

        {!isVerticalSwim &&
          (cursorState === 'default' || cursorState === 'hover' || cursorState === 'select') && (
          <svg viewBox="0 0 100 100" className="koi-svg" fill="none">
            {cursorState === 'hover' && (
              <g className="koi-ripples" strokeLinecap="round">
                <path
                  d="M10 22 A11 11 0 0 1 25 10"
                  className="koi-ripple-ring koi-ripple-1"
                  stroke="var(--koi-vermilion)"
                  strokeWidth="2.1"
                />
                <path
                  d="M6 25 A16 16 0 0 1 28 7"
                  className="koi-ripple-ring koi-ripple-2"
                  stroke="var(--koi-gold-deep)"
                  strokeWidth="1.7"
                />
                <path
                  d="M2 28 A21 21 0 0 1 32 4"
                  className="koi-ripple-ring koi-ripple-3"
                  stroke="var(--koi-jade)"
                  strokeWidth="1.4"
                />
              </g>
            )}

            {cursorState === 'select' && (
              <g
                className="koi-select-brackets"
                stroke="var(--koi-bracket)"
                strokeWidth="2.3"
                strokeLinecap="square"
              >
                <path d="M6 22 L6 8 L20 8 M10 12 L10 18 M10 12 L16 12" />
                <path d="M66 8 L80 8 L80 22 M76 12 L76 18 M76 12 L70 12" />
                <path d="M6 82 L6 96 L20 96 M10 92 L10 86 M10 92 L16 92" />
                <path d="M66 96 L80 96 L80 82 M76 92 L76 86 M76 92 L70 92" />
                <path d="M34 7 H52 M43 7 V12 M34 97 H52 M43 97 V92" strokeWidth="2.6" />
              </g>
            )}

            <LiveKoiArt variant="kohaku" />
          </svg>
        )}

        {cursorState === 'text' && <TextIBeamKoi />}

        {cursorState === 'loading' && (
          <svg viewBox="0 0 100 100" className="koi-svg koi-svg-loading" fill="none">
            <g stroke="var(--koi-gold-deep)" strokeOpacity="0.68" strokeWidth="1.6" strokeLinecap="round">
              <path d="M48 6 A44 44 0 0 1 88 28" />
              <path d="M94 52 A44 44 0 0 1 70 90" stroke="var(--koi-vermilion)" strokeOpacity="0.58" />
              <path d="M44 94 A44 44 0 0 1 8 62" />
              <path d="M10 34 A44 44 0 0 1 36 10" stroke="var(--koi-jade)" strokeOpacity="0.62" />
            </g>

            <g transform="translate(26, 2) scale(0.76)">
              <LiveKoiArt variant="kohaku" />
            </g>

            <g transform="translate(74, 96) rotate(180) scale(0.66)">
              <LiveKoiArt variant="jade" />
            </g>
          </svg>
        )}
      </div>
    </div>
    </>
  );
};
