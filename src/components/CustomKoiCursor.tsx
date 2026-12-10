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

  const spine: Array<{ x: number; y: number; nx: number; ny: number }> = [];
  for (let i = 0; i < segCount; i += 1) {
    const s = i / (segCount - 1);
    const sx = -2 - s * totalLen;
    const wave =
      Math.sin(phase - s * 3.7) * (0.25 + s * s * 4.6) * ampScale +
      turnBend * s * s * 7.5;
    spine.push({ x: sx, y: wave, nx: 0, ny: 1 });
  }

  for (let i = 0; i < segCount; i += 1) {
    const prev = spine[Math.max(0, i - 1)];
    const next = spine[Math.min(segCount - 1, i + 1)];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    spine[i].nx = -ty / len;
    spine[i].ny = tx / len;
  }

  ctx.save();
  ctx.scale(scale, scale);

  // Articulated Forked Caudal Tail Fin trailing from final spine node
  const tailBase = spine[segCount - 1];
  const tailPrev = spine[segCount - 2];
  const tailAngle = Math.atan2(tailBase.y - tailPrev.y, tailBase.x - tailPrev.x);
  const tailFlutter = Math.sin(phase - 3.9) * (0.28 + speedNorm * 0.2);

  ctx.save();
  ctx.translate(tailBase.x, tailBase.y);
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
  const vNode = spine[5];
  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.translate(vNode.x, vNode.y);
    ctx.rotate(Math.atan2(vNode.ny * side, vNode.nx * side) - side * 0.65 + Math.sin(phase - 2) * 0.14);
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
  });

  // Feathering Pectoral Fins near shoulder (spine[2])
  const pNode = spine[2];
  const pecBeat = Math.cos(phase * 0.9) * (0.24 + speedNorm * 0.18);
  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.translate(pNode.x + pNode.nx * side * 3.8, pNode.y + pNode.ny * side * 3.8);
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
  });

  // Main Supple Torso Contour from left & right normals
  const leftPts: Array<[number, number]> = [];
  const rightPts: Array<[number, number]> = [];
  for (let i = 0; i < segCount; i += 1) {
    const p = spine[i];
    const w = SPINE_WIDTHS[i];
    leftPts.push([p.x + p.nx * w, p.y + p.ny * w]);
    rightPts.push([p.x - p.nx * w, p.y - p.ny * w]);
  }

  ctx.fillStyle = pal.body;
  ctx.beginPath();
  ctx.moveTo(spine[0].x + 2.4, spine[0].y);
  ctx.quadraticCurveTo(leftPts[0][0] + 1, leftPts[0][1], leftPts[1][0], leftPts[1][1]);
  for (let i = 1; i < segCount - 1; i += 1) {
    const mx = (leftPts[i][0] + leftPts[i + 1][0]) * 0.5;
    const my = (leftPts[i][1] + leftPts[i + 1][1]) * 0.5;
    ctx.quadraticCurveTo(leftPts[i][0], leftPts[i][1], mx, my);
  }
  ctx.lineTo(tailBase.x, tailBase.y);
  for (let i = segCount - 1; i > 0; i -= 1) {
    const mx = (rightPts[i][0] + rightPts[i - 1][0]) * 0.5;
    const my = (rightPts[i][1] + rightPts[i - 1][1]) * 0.5;
    ctx.quadraticCurveTo(rightPts[i][0], rightPts[i][1], mx, my);
  }
  ctx.quadraticCurveTo(rightPts[0][0] + 1, rightPts[0][1], spine[0].x + 2.4, spine[0].y);
  ctx.closePath();
  ctx.fill();

  // Golden Head Cap + Tancho Crown Spot
  ctx.fillStyle = pal.head;
  ctx.beginPath();
  ctx.ellipse(spine[1].x + 1.5, spine[1].y, 5.2, 4.3, 0, 0, TAU);
  ctx.fill();

  ctx.fillStyle = pal.patch;
  ctx.beginPath();
  ctx.ellipse(spine[1].x + 1.1, spine[1].y, 2.3, 1.7, 0, 0, TAU);
  ctx.fill();

  // Kohaku Shoulder & Rear Patches along flexed spine
  ctx.fillStyle = pal.patch;
  ctx.globalAlpha = 0.88;
  ctx.beginPath();
  ctx.ellipse(spine[3].x, spine[3].y, 4.2, 3.3, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(spine[6].x, spine[6].y, 2.7, 1.8, 0, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Flowing Dorsal Ridge Fin along spine[2..6]
  ctx.fillStyle = pal.fin;
  ctx.globalAlpha = 0.78;
  ctx.beginPath();
  ctx.moveTo(spine[2].x, spine[2].y);
  for (let i = 3; i <= 6; i += 1) {
    ctx.lineTo(spine[i].x, spine[i].y + 1.6);
  }
  for (let i = 6; i >= 2; i -= 1) {
    ctx.lineTo(spine[i].x, spine[i].y - 0.6);
  }
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Twin Eyes & Whisker Barbels
  [-1, 1].forEach((side) => {
    const ex = spine[1].x + 2 + spine[1].nx * side * 2.5;
    const ey = spine[1].y + spine[1].ny * side * 2.5;
    ctx.fillStyle = pal.eyeCream;
    ctx.beginPath();
    ctx.arc(ex, ey, 1.15, 0, TAU);
    ctx.fill();
    ctx.fillStyle = pal.patch;
    ctx.beginPath();
    ctx.arc(ex + 0.3, ey, 0.55, 0, TAU);
    ctx.fill();

    // Sweeping Barbels
    const bx = spine[0].x + 1.2 + spine[0].nx * side * 1.4;
    const by = spine[0].y + spine[0].ny * side * 1.4;
    ctx.strokeStyle = pal.patch;
    ctx.lineWidth = 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + 1.8, by + side * 3.5, bx - 1.5, by + side * 5.5);
    ctx.stroke();
  });

  ctx.restore();
}

function drawTextIBeamKoi(ctx: CanvasRenderingContext2D, time: number) {
  ctx.save();
  ctx.translate(HOTSPOT, HOTSPOT);
  ctx.strokeStyle = '#ee3c2f';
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
  ctx.strokeStyle = 'rgba(240, 182, 73, 0.72)';
  ctx.beginPath();
  ctx.arc(0, 0, 20, -0.4, 1.5);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(238, 60, 47, 0.65)';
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
  const [visible, setVisible] = useState(false);
  const [cursorState, setCursorState] = useState<KoiCursorState>('default');

  const nodeRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const posRef = useRef({ x: -100, y: -100 });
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
      const elapsedSec = (now - startTime) * 0.001;

      const curScrollY = window.scrollY;
      const scrollDy = curScrollY - lastScrollY;
      lastScrollY = curScrollY;

      if (!document.hidden && nodeRef.current && canvasRef.current && swimRef.current.hasMoved) {
        const { x, y } = posRef.current;
        nodeRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        const swim = swimRef.current;
        const state = stateRef.current;

        if (!prefersReduced) {
          const instScrollVel = clamp(scrollDy / dt, -3600, 3600);
          const scrollLerp =
            Math.abs(instScrollVel) > 10 ? Math.min(1, dt * 12) : Math.min(1, dt * 5.8);
          swim.scrollVel += (instScrollVel - swim.scrollVel) * scrollLerp;
          if (Math.abs(swim.scrollVel) < 6 && Math.abs(instScrollVel) < 1) {
            swim.scrollVel = 0;
          }

          const absScrollVel = Math.abs(swim.scrollVel);
          const canSwimVertically =
            !pressedRef.current && state !== 'text' && state !== 'loading';

          if (canSwimVertically && absScrollVel > 32) {
            swim.scrollDir = swim.scrollVel > 0 ? 'down' : 'up';
            swim.lastScrollDirTime = now;
            // Steer koi toward vertical scroll direction
            swim.targetHeading = swim.scrollDir === 'down' ? Math.PI / 2 : -Math.PI / 2;
          } else if (
            swim.scrollDir !== 'idle' &&
            (!canSwimVertically || (absScrollVel < 16 && now - swim.lastScrollDirTime > 150))
          ) {
            swim.scrollDir = 'idle';
          }

          // Smooth shortest-arc turn toward direction of motion (full 360°)
          const headingDiff = normalizeAngle(swim.targetHeading - swim.heading);
          swim.heading = normalizeAngle(swim.heading + headingDiff * Math.min(1, dt * 16));
          swim.turnBend += (clamp(headingDiff * 1.4, -1.2, 1.2) - swim.turnBend) * Math.min(1, dt * 10);

          swim.speed *= Math.max(0, 1 - dt * 5.0);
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

          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

            if (state === 'text') {
              drawTextIBeamKoi(ctx, elapsedSec);
            } else if (state === 'loading') {
              drawLoadingTwinKoi(ctx, elapsedSec);
            } else {
              // Hover water ripple rings centered at snout hotspot
              if (state === 'hover') {
                const rippleColors = ['#ee3c2f', '#f0b649', '#55b99d'];
                rippleColors.forEach((col, rIdx) => {
                  const p = ((elapsedSec * 0.9 + rIdx * 0.33) % 1);
                  ctx.strokeStyle = col;
                  ctx.globalAlpha = (1 - p) * 0.78;
                  ctx.lineWidth = 1.6;
                  ctx.beginPath();
                  ctx.arc(HOTSPOT, HOTSPOT, 5 + p * 14, 0, TAU);
                  ctx.stroke();
                });
                ctx.globalAlpha = 1;
              }

              // Select targeting brackets around snout hotspot
              if (state === 'select') {
                ctx.strokeStyle = '#f0b649';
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
                ctx.strokeStyle = `rgba(240, 182, 73, ${wakeAlpha.toFixed(3)})`;
                ctx.lineWidth = 1.2;
                ctx.lineCap = 'round';
                [-1, 1].forEach((side) => {
                  const waveOff = Math.sin(swim.phase - 2.2) * 1.8;
                  ctx.beginPath();
                  ctx.moveTo(-12, side * 9);
                  ctx.quadraticCurveTo(-24, side * 12 + waveOff, -36, side * 10);
                  ctx.stroke();
                });
              }

              const kScale = state === 'select' ? 0.92 : state === 'hover' ? 1.06 : 1;
              drawProceduralKoi(ctx, 'kohaku', swim.phase, swim.turnBend, speedNorm, kScale);
              ctx.restore();
            }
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
        setVisible(false);
        return;
      }

      const x = e.clientX;
      const y = e.clientY;

      if (!swimRef.current.hasMoved) {
        posRef.current = { x, y };
        trailMetaRef.current.lastX = x;
        trailMetaRef.current.lastY = y;
        swimRef.current.hasMoved = true;
        if (nodeRef.current) {
          nodeRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
      } else {
        const dx = x - posRef.current.x;
        const dy = y - posRef.current.y;
        const step = Math.hypot(dx, dy);
        if (step > 1.2) {
          swimRef.current.speed = Math.min(900, swimRef.current.speed * 0.6 + step * 18);
          swimRef.current.targetHeading = Math.atan2(dy, dx);
        }
        posRef.current.x = x;
        posRef.current.y = y;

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
      if (e.pointerType === 'touch') {
        pressedRef.current = false;
        document.documentElement.classList.remove('has-koi-cursor');
        setVisible(false);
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
        className={`koi-cursor koi-state-${cursorState} ${visible ? 'is-visible' : ''}`}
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
