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

const CANVAS_SIZE = 88;
const HOTSPOT = CANVAS_SIZE / 2;
const TAU = Math.PI * 2;

const PALETTE = {
  kohaku: {
    body: '#f8fafc',
    head: '#f5c451',
    patch: '#ff334b',
    fin: '#2dd4bf',
    finEdge: 'rgba(255, 51, 75, 0.52)',
    eyeCream: '#07080d',
  },
  jade: {
    body: '#2dd4bf',
    head: '#14b8a6',
    patch: '#f5c451',
    fin: '#f8fafc',
    finEdge: 'rgba(45, 212, 191, 0.55)',
    eyeCream: '#07080d',
  },
} as const;

const SPINE_WIDTHS = [2.6, 5.2, 6.2, 5.7, 4.7, 3.6, 2.5, 1.6, 0.9] as const;

const SIDES = [-1, 1] as const;
const HOVER_RIPPLE_COLORS = ['#ff334b', '#f5c451', '#2dd4bf'] as const;

// Preallocated reusable spine buffers to prevent per-frame GC churn
const SPINE_X = new Float64Array(9);
const SPINE_Y = new Float64Array(9);
const SPINE_NX = new Float64Array(9);
const SPINE_NY = new Float64Array(9);
const LEFT_X = new Float64Array(9);
const LEFT_Y = new Float64Array(9);
const RIGHT_X = new Float64Array(9);
const RIGHT_Y = new Float64Array(9);

/**
 * Draw a procedural multi-segment swimming Koi oriented along +X with snout at (0, 0)
 * and body trailing backward toward -X.
 */
function drawProceduralKoi(
  ctx: CanvasRenderingContext2D,
  variant: 'kohaku' | 'jade',
  phase: number,
  turnBend: number,
  speedNorm: number,
  scale = 1
) {
  const pal = PALETTE[variant];
  const segCount = SPINE_WIDTHS.length;
  const totalLen = 30;
  const ampScale = 1 + speedNorm * 0.65;

  for (let i = 0; i < segCount; i += 1) {
    const s = i / (segCount - 1);
    SPINE_X[i] = -2 - s * totalLen;
    SPINE_Y[i] =
      Math.sin(phase - s * 3.7) * (0.25 + s * s * 4.6) * ampScale +
      turnBend * s * s * 7.5;
  }

  for (let i = 0; i < segCount; i += 1) {
    const prevIdx = i > 0 ? i - 1 : 0;
    const nextIdx = i < segCount - 1 ? i + 1 : segCount - 1;
    const tx = SPINE_X[nextIdx] - SPINE_X[prevIdx];
    const ty = SPINE_Y[nextIdx] - SPINE_Y[prevIdx];
    const len = Math.hypot(tx, ty) || 1;
    SPINE_NX[i] = -ty / len;
    SPINE_NY[i] = tx / len;
  }

  ctx.save();
  ctx.scale(scale, scale);

  // Articulated Forked Caudal Tail Fin trailing from final spine node
  const tailX = SPINE_X[segCount - 1];
  const tailY = SPINE_Y[segCount - 1];
  const tailAngle = Math.atan2(tailY - SPINE_Y[segCount - 2], tailX - SPINE_X[segCount - 2]);
  const tailFlutter = Math.sin(phase - 3.9) * (0.28 + speedNorm * 0.2);

  ctx.save();
  ctx.translate(tailX, tailY);
  ctx.rotate(tailAngle + tailFlutter);
  ctx.fillStyle = pal.fin;
  ctx.strokeStyle = pal.head;
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.moveTo(1, 0);
  ctx.bezierCurveTo(6, -5, 11, -7.5, 13.5, -5.5);
  ctx.bezierCurveTo(11, -2.5, 9, -0.5, 6.5, 0);
  ctx.bezierCurveTo(9, 0.5, 11, 2.5, 13.5, 5.5);
  ctx.bezierCurveTo(11, 7.5, 6, 5, 1, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Ventral / Anal Fins near s = 0.62
  const vx = SPINE_X[5];
  const vy = SPINE_Y[5];
  const vnx = SPINE_NX[5];
  const vny = SPINE_NY[5];
  for (let sIdx = 0; sIdx < 2; sIdx += 1) {
    const side = SIDES[sIdx];
    ctx.save();
    ctx.translate(vx, vy);
    ctx.rotate(Math.atan2(vny * side, vnx * side) - side * 0.65 + Math.sin(phase - 2) * 0.14);
    ctx.fillStyle = pal.fin;
    ctx.strokeStyle = pal.finEdge;
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(4, side * 3.5, 6.8, side * 1.2);
    ctx.quadraticCurveTo(3.2, side * 0.2, 0, 0);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Feathering Pectoral Fins near shoulder (spine[2])
  const px = SPINE_X[2];
  const py = SPINE_Y[2];
  const pnx = SPINE_NX[2];
  const pny = SPINE_NY[2];
  const pecBeat = Math.cos(phase * 0.9) * (0.24 + speedNorm * 0.18);
  for (let sIdx = 0; sIdx < 2; sIdx += 1) {
    const side = SIDES[sIdx];
    ctx.save();
    ctx.translate(px + pnx * side * 3.8, py + pny * side * 3.8);
    ctx.rotate(side * (1.28 + pecBeat));
    ctx.fillStyle = pal.fin;
    ctx.strokeStyle = pal.head;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-2, side * 6.5, -6.5, side * 10.5, -10.5, side * 8.2);
    ctx.bezierCurveTo(-7.5, side * 4.5, -4, side * 1.5, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Main Supple Torso Contour from left & right normals
  for (let i = 0; i < segCount; i += 1) {
    const w = SPINE_WIDTHS[i];
    LEFT_X[i] = SPINE_X[i] + SPINE_NX[i] * w;
    LEFT_Y[i] = SPINE_Y[i] + SPINE_NY[i] * w;
    RIGHT_X[i] = SPINE_X[i] - SPINE_NX[i] * w;
    RIGHT_Y[i] = SPINE_Y[i] - SPINE_NY[i] * w;
  }

  // Soft crisp silhouette shadow inside canvas (avoids offscreen CSS drop-shadow stalls)
  const drawBodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(SPINE_X[0] + 2.4, SPINE_Y[0]);
    ctx.quadraticCurveTo(LEFT_X[0] + 1, LEFT_Y[0], LEFT_X[1], LEFT_Y[1]);
    for (let i = 1; i < segCount - 1; i += 1) {
      const mx = (LEFT_X[i] + LEFT_X[i + 1]) * 0.5;
      const my = (LEFT_Y[i] + LEFT_Y[i + 1]) * 0.5;
      ctx.quadraticCurveTo(LEFT_X[i], LEFT_Y[i], mx, my);
    }
    ctx.lineTo(tailX, tailY);
    for (let i = segCount - 1; i > 0; i -= 1) {
      const mx = (RIGHT_X[i] + RIGHT_X[i - 1]) * 0.5;
      const my = (RIGHT_Y[i] + RIGHT_Y[i - 1]) * 0.5;
      ctx.quadraticCurveTo(RIGHT_X[i], RIGHT_Y[i], mx, my);
    }
    ctx.quadraticCurveTo(RIGHT_X[0] + 1, RIGHT_Y[0], SPINE_X[0] + 2.4, SPINE_Y[0]);
    ctx.closePath();
  };

  ctx.save();
  ctx.translate(0, 1.8);
  ctx.fillStyle = 'rgba(4, 6, 12, 0.34)';
  drawBodyPath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = pal.body;
  drawBodyPath();
  ctx.fill();

  // Golden Head Cap + Tancho Crown Spot
  ctx.fillStyle = pal.head;
  ctx.beginPath();
  ctx.ellipse(SPINE_X[1] + 1.5, SPINE_Y[1], 5.2, 4.3, 0, 0, TAU);
  ctx.fill();

  ctx.fillStyle = pal.patch;
  ctx.beginPath();
  ctx.ellipse(SPINE_X[1] + 1.1, SPINE_Y[1], 2.3, 1.7, 0, 0, TAU);
  ctx.fill();

  // Kohaku Shoulder & Rear Patches along flexed spine
  ctx.fillStyle = pal.patch;
  ctx.globalAlpha = 0.88;
  ctx.beginPath();
  ctx.ellipse(SPINE_X[3], SPINE_Y[3], 4.2, 3.3, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(SPINE_X[6], SPINE_Y[6], 2.7, 1.8, 0, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Flowing Dorsal Ridge Fin along spine[2..6]
  ctx.fillStyle = pal.fin;
  ctx.globalAlpha = 0.78;
  ctx.beginPath();
  ctx.moveTo(SPINE_X[2], SPINE_Y[2]);
  for (let i = 3; i <= 6; i += 1) {
    ctx.lineTo(SPINE_X[i], SPINE_Y[i] + 1.6);
  }
  for (let i = 6; i >= 2; i -= 1) {
    ctx.lineTo(SPINE_X[i], SPINE_Y[i] - 0.6);
  }
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Twin Eyes & Whisker Barbels
  for (let sIdx = 0; sIdx < 2; sIdx += 1) {
    const side = SIDES[sIdx];
    const ex = SPINE_X[1] + 2 + SPINE_NX[1] * side * 2.5;
    const ey = SPINE_Y[1] + SPINE_NY[1] * side * 2.5;
    ctx.fillStyle = pal.eyeCream;
    ctx.beginPath();
    ctx.arc(ex, ey, 1.15, 0, TAU);
    ctx.fill();
    ctx.fillStyle = pal.patch;
    ctx.beginPath();
    ctx.arc(ex + 0.3, ey, 0.55, 0, TAU);
    ctx.fill();

    // Sweeping Barbels
    const bx = SPINE_X[0] + 1.2 + SPINE_NX[0] * side * 1.4;
    const by = SPINE_Y[0] + SPINE_NY[0] * side * 1.4;
    ctx.strokeStyle = pal.patch;
    ctx.lineWidth = 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + 1.8, by + side * 3.5, bx - 1.5, by + side * 5.5);
    ctx.stroke();
  }

  ctx.restore();
}

function drawTextIBeamKoi(ctx: CanvasRenderingContext2D, time: number) {
  ctx.save();
  ctx.translate(HOTSPOT, HOTSPOT);
  ctx.strokeStyle = '#ff334b';
  ctx.lineWidth = 1.4;
  ctx.lineCap = 'round';

  // Top & Bottom serif brackets
  ctx.beginPath();
  ctx.moveTo(-10, -14);
  ctx.lineTo(10, -14);
  ctx.moveTo(-9, 14);
  ctx.lineTo(9, 14);
  ctx.stroke();

  // Vertical slender koi rotated upward
  ctx.rotate(-Math.PI / 2);
  ctx.translate(15, 0);
  drawProceduralKoi(ctx, 'kohaku', time * 3.2, 0, 0.1, 0.85);
  ctx.restore();
}

function drawLoadingTwinKoi(ctx: CanvasRenderingContext2D, time: number) {
  ctx.save();
  ctx.translate(HOTSPOT, HOTSPOT);
  ctx.rotate(time * 2.8);

  // Orbit arcs
  ctx.lineWidth = 1.4;
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(245, 196, 81, 0.72)';
  ctx.beginPath();
  ctx.arc(0, 0, 20, -0.4, 1.5);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 51, 75, 0.65)';
  ctx.beginPath();
  ctx.arc(0, 0, 20, Math.PI - 0.4, Math.PI + 1.5);
  ctx.stroke();

  // Twin orbiting Kohaku & Jade koi
  ctx.save();
  ctx.translate(15, -3);
  ctx.rotate(Math.PI * 0.55);
  drawProceduralKoi(ctx, 'kohaku', time * 6.5, 0.35, 0.5, 0.68);
  ctx.restore();

  ctx.save();
  ctx.translate(-15, 3);
  ctx.rotate(-Math.PI * 0.45);
  drawProceduralKoi(ctx, 'jade', time * 6.5 + Math.PI, 0.35, 0.5, 0.62);
  ctx.restore();

  ctx.restore();
}

export const CustomKoiCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);

  const nodeRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const visibleRef = useRef(false);
  const targetPosRef = useRef({ x: -100, y: -100 });
  const renderPosRef = useRef({ x: -100, y: -100 });
  const pointerSampleRef = useRef({ lastEventAt: 0, velX: 0, velY: 0 });
  const scrollDirtyRef = useRef(false);
  const swimRef = useRef({
    heading: -Math.PI * 0.75,
    targetHeading: -Math.PI * 0.75,
    turnBend: 0,
    scrollVel: 0,
    lastScrollDirTime: 0,
    scrollDir: 'idle' as 'idle' | 'up' | 'down',
    phase: 0,
    speed: 0,
    hasMoved: false,
  });
  const pressedRef = useRef(false);
  const targetRef = useRef<EventTarget | null>(null);
  const stateRef = useRef<KoiCursorState>('default');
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
    const startTime = lastTime;
    let lastScrollY = window.scrollY;
    const ctx = canvasRef.current?.getContext('2d') ?? null;

    const setCursorVisible = (nextVisible: boolean) => {
      if (visibleRef.current === nextVisible) return;
      visibleRef.current = nextVisible;
      const node = nodeRef.current;
      if (!node) return;
      if (nextVisible) {
        node.classList.add('is-visible');
      } else {
        node.classList.remove('is-visible');
      }
    };

    const updateState = () => {
      const next = resolveCursorState(targetRef.current, pressedRef.current);
      if (next !== stateRef.current) {
        const node = nodeRef.current;
        if (node) {
          node.classList.remove(`koi-state-${stateRef.current}`);
          node.classList.add(`koi-state-${next}`);
        }
        stateRef.current = next;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.034);
      lastTime = now;
      const elapsedSec = (now - startTime) * 0.001;

      const curScrollY = window.scrollY;
      const scrollDy = curScrollY - lastScrollY;
      lastScrollY = curScrollY;

      if (!document.hidden && nodeRef.current && canvasRef.current && ctx && swimRef.current.hasMoved) {
        if (scrollDirtyRef.current) {
          scrollDirtyRef.current = false;
          const hit = document.elementFromPoint(targetPosRef.current.x, targetPosRef.current.y);
          if (hit) {
            targetRef.current = hit;
            updateState();
          }
        }

        // Smooth sub-frame cursor interpolation eliminates poll-rate micro-stutter without input lag
        const tPos = targetPosRef.current;
        const rPos = renderPosRef.current;
        const gapDist = Math.hypot(tPos.x - rPos.x, tPos.y - rPos.y);
        if (gapDist > 220 || prefersReduced) {
          rPos.x = tPos.x;
          rPos.y = tPos.y;
        } else if (gapDist > 0.05) {
          const glideAlpha = 1 - Math.exp(-52 * dt);
          rPos.x += (tPos.x - rPos.x) * glideAlpha;
          rPos.y += (tPos.y - rPos.y) * glideAlpha;
        }
        nodeRef.current.style.transform = `translate3d(${rPos.x.toFixed(2)}px, ${rPos.y.toFixed(2)}px, 0)`;

        const swim = swimRef.current;
        const state = stateRef.current;

        if (!prefersReduced) {
          const ps = pointerSampleRef.current;
          const velDecay = Math.exp(-10 * dt);
          ps.velX *= velDecay;
          ps.velY *= velDecay;

          const instScrollVel = clamp(scrollDy / dt, -3600, 3600);
          const scrollAlpha = 1 - Math.exp(-(Math.abs(instScrollVel) > 10 ? 14 : 6.5) * dt);
          swim.scrollVel += (instScrollVel - swim.scrollVel) * scrollAlpha;
          if (Math.abs(swim.scrollVel) < 6 && Math.abs(instScrollVel) < 1) {
            swim.scrollVel = 0;
          }

          const absScrollVel = Math.abs(swim.scrollVel);
          const canSwimVertically =
            !pressedRef.current && state !== 'text' && state !== 'loading';

          if (canSwimVertically && absScrollVel > 32) {
            swim.scrollDir = swim.scrollVel > 0 ? 'down' : 'up';
            swim.lastScrollDirTime = now;
            swim.targetHeading = swim.scrollDir === 'down' ? Math.PI / 2 : -Math.PI / 2;
          } else if (
            swim.scrollDir !== 'idle' &&
            (!canSwimVertically || (absScrollVel < 16 && now - swim.lastScrollDirTime > 150))
          ) {
            swim.scrollDir = 'idle';
          }

          // Smooth shortest-arc turn toward direction of motion (frame-rate independent exponential)
          const headingDiff = normalizeAngle(swim.targetHeading - swim.heading);
          const turnAlpha = 1 - Math.exp(-14 * dt);
          const bendAlpha = 1 - Math.exp(-10 * dt);
          swim.heading = normalizeAngle(swim.heading + headingDiff * turnAlpha);
          swim.turnBend += (clamp(headingDiff * 1.35, -1.15, 1.15) - swim.turnBend) * bendAlpha;

          swim.speed *= Math.exp(-5.4 * dt);
          const combinedSpeed = swim.speed + absScrollVel * 0.55;
          const speedNorm = Math.min(1, combinedSpeed / 650);
          const beatRate = 4.6 + speedNorm * 10.5;
          swim.phase += dt * beatRate;

          // Render procedural directional Koi onto HiDPI canvas
          const canvas = canvasRef.current;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const targetBuf = Math.round(CANVAS_SIZE * dpr);
          if (canvas.width !== targetBuf || canvas.height !== targetBuf) {
            canvas.width = targetBuf;
            canvas.height = targetBuf;
          }

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

          if (state === 'text') {
            drawTextIBeamKoi(ctx, elapsedSec);
          } else if (state === 'loading') {
            drawLoadingTwinKoi(ctx, elapsedSec);
          } else {
            // Hover water ripple rings centered at snout hotspot
            if (state === 'hover') {
              for (let rIdx = 0; rIdx < 3; rIdx += 1) {
                const p = ((elapsedSec * 0.9 + rIdx * 0.33) % 1);
                ctx.strokeStyle = HOVER_RIPPLE_COLORS[rIdx];
                ctx.globalAlpha = (1 - p) * 0.78;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.arc(HOTSPOT, HOTSPOT, 5 + p * 14, 0, TAU);
                ctx.stroke();
              }
              ctx.globalAlpha = 1;
            }

            // Select targeting brackets around snout hotspot
            if (state === 'select') {
              ctx.strokeStyle = '#f5c451';
              ctx.lineWidth = 1.8;
              ctx.lineCap = 'square';
              const b = 14;
              const s = 5;
              ctx.beginPath();
              ctx.moveTo(HOTSPOT - b, HOTSPOT - b + s);
              ctx.lineTo(HOTSPOT - b, HOTSPOT - b);
              ctx.lineTo(HOTSPOT - b + s, HOTSPOT - b);
              ctx.moveTo(HOTSPOT + b - s, HOTSPOT - b);
              ctx.lineTo(HOTSPOT + b, HOTSPOT - b);
              ctx.lineTo(HOTSPOT + b, HOTSPOT - b + s);
              ctx.moveTo(HOTSPOT - b, HOTSPOT + b - s);
              ctx.lineTo(HOTSPOT - b, HOTSPOT + b);
              ctx.lineTo(HOTSPOT - b + s, HOTSPOT + b);
              ctx.moveTo(HOTSPOT + b - s, HOTSPOT + b);
              ctx.lineTo(HOTSPOT + b, HOTSPOT + b);
              ctx.lineTo(HOTSPOT + b, HOTSPOT + b - s);
              ctx.stroke();
            }

            // Draw directional procedural Koi rotated along heading
            ctx.save();
            ctx.translate(HOTSPOT, HOTSPOT);
            ctx.rotate(swim.heading);

            // Trailing water wake lines when swimming briskly
            if (speedNorm > 0.14 || swim.scrollDir !== 'idle') {
              const wakeAlpha = Math.min(0.65, 0.22 + speedNorm * 0.45);
              ctx.strokeStyle = `rgba(245, 196, 81, ${wakeAlpha.toFixed(3)})`;
              ctx.lineWidth = 1.2;
              ctx.lineCap = 'round';
              const waveOff = Math.sin(swim.phase - 2.2) * 1.8;
              for (let sIdx = 0; sIdx < 2; sIdx += 1) {
                const side = SIDES[sIdx];
                ctx.beginPath();
                ctx.moveTo(-12, side * 9);
                ctx.quadraticCurveTo(-24, side * 12 + waveOff, -36, side * 10);
                ctx.stroke();
              }
            }

            const kScale = state === 'select' ? 0.92 : state === 'hover' ? 1.06 : 1;
            drawProceduralKoi(ctx, 'kohaku', swim.phase, swim.turnBend, speedNorm, kScale);
            ctx.restore();
          }
        }
      }

      // Animate fading Chinese calligraphy trail behind cursor
      if (!document.hidden && !prefersReduced) {
        const states = trailStateRef.current;
        const spans = trailSpanRefs.current;
        for (let i = 0; i < TRAIL_POOL_SIZE; i += 1) {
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
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        document.documentElement.classList.remove('has-koi-cursor');
        setCursorVisible(false);
        return;
      }

      const x = e.clientX;
      const y = e.clientY;
      const now = performance.now();

      if (!swimRef.current.hasMoved) {
        targetPosRef.current = { x, y };
        renderPosRef.current = { x, y };
        pointerSampleRef.current = { lastEventAt: now, velX: 0, velY: 0 };
        trailMetaRef.current.lastX = x;
        trailMetaRef.current.lastY = y;
        swimRef.current.hasMoved = true;
        if (nodeRef.current) {
          nodeRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        }
      } else {
        const dx = x - targetPosRef.current.x;
        const dy = y - targetPosRef.current.y;
        const step = Math.hypot(dx, dy);
        const evDt = Math.max((now - pointerSampleRef.current.lastEventAt) / 1000, 0.004);
        pointerSampleRef.current.lastEventAt = now;

        if (step > 0.4) {
          const rawVx = clamp(dx / evDt, -2400, 2400);
          const rawVy = clamp(dy / evDt, -2400, 2400);
          const ps = pointerSampleRef.current;
          const vAlpha = 1 - Math.exp(-28 * Math.min(evDt, 0.05));
          ps.velX += (rawVx - ps.velX) * vAlpha;
          ps.velY += (rawVy - ps.velY) * vAlpha;

          const smoothSpeed = Math.hypot(ps.velX, ps.velY);
          swimRef.current.speed = Math.min(900, swimRef.current.speed * 0.55 + step * 18);
          // Only update swimming direction once smoothed velocity clears pixel-grid micro-jitter
          if (smoothSpeed > 32) {
            swimRef.current.targetHeading = Math.atan2(ps.velY, ps.velX);
          }
        }
        targetPosRef.current.x = x;
        targetPosRef.current.y = y;

        // Emit Chinese character trail behind swimming direction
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
            item.x0 = x - ux * 20 + -uy * sway;
            item.y0 = y - uy * 20 + ux * sway;
            item.vx = -ux * 10 + -uy * (sway * 0.8);
            item.vy = -uy * 10 + 9;
            item.rot = clamp((Math.atan2(dy, dx) * 180) / Math.PI * 0.12, -14, 14);
            item.bornAt = now;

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
      setCursorVisible(true);
      updateState();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        pressedRef.current = false;
        document.documentElement.classList.remove('has-koi-cursor');
        setCursorVisible(false);
        return;
      }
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
      if (!swimRef.current.hasMoved || !visibleRef.current) return;
      scrollDirtyRef.current = true;
    };

    const onPointerLeave = () => {
      pressedRef.current = false;
      setCursorVisible(false);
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
        className="koi-cursor koi-state-default"
        aria-hidden="true"
      >
        <canvas
          ref={canvasRef}
          className="koi-canvas"
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
        />
      </div>
    </>
  );
};
