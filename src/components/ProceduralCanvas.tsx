import React, { useEffect, useRef } from 'react';

export interface ProceduralFrameState {
  time: number;
  hover: number;
  pulse: number;
  color: string;
}

export interface ProceduralCanvasProps {
  width?: number;
  height?: number;
  fluid?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ariaHidden?: boolean;
  interactive?: boolean;
  draw: (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    state: ProceduralFrameState
  ) => void;
}

/**
 * Shared HiDPI, viewport-culled, reduced-motion-aware procedural HTML5 Canvas
 * renderer for code-generated motifs, architecture, lanterns, and scenery.
 */
export const ProceduralCanvas: React.FC<ProceduralCanvasProps> = ({
  width,
  height,
  fluid = false,
  className = '',
  style,
  ariaHidden = true,
  interactive = false,
  draw,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawRef = useRef(draw);

  useEffect(() => {
    drawRef.current = draw;
  }, [draw]);

  const hoverTargetRef = useRef(0);
  const hoverValRef = useRef(0);
  const pulseValRef = useRef(0);
  const kickLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cssW = fluid ? (canvas.clientWidth || width || 100) : (width ?? (canvas.clientWidth || 100));
    let cssH = fluid ? (canvas.clientHeight || height || 100) : (height ?? (canvas.clientHeight || 100));
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let cachedColor = getComputedStyle(canvas).color || 'rgb(230, 179, 64)';
    const isInsideIntro = canvas.closest('.first-load-intro') !== null;
    let introPaused =
      !isInsideIntro && document.documentElement.getAttribute('data-intro') === 'hold';
    let inView = true;
    let rafId: number | null = null;
    let lastTime = performance.now();
    const startTime = lastTime;

    const syncBufferSize = () => {
      cssW = fluid ? (canvas.clientWidth || width || 100) : (width ?? (canvas.clientWidth || 100));
      cssH = fluid ? (canvas.clientHeight || height || 100) : (height ?? (canvas.clientHeight || 100));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cachedColor = getComputedStyle(canvas).color || 'rgb(230, 179, 64)';
      const targetW = Math.max(1, Math.round(cssW * dpr));
      const targetH = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.004), 0.05);
      lastTime = now;

      hoverValRef.current +=
        (hoverTargetRef.current - hoverValRef.current) * Math.min(1, dt * 8);
      if (pulseValRef.current > 0.001) {
        pulseValRef.current = Math.max(0, pulseValRef.current - dt * 1.45);
      } else {
        pulseValRef.current = 0;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      drawRef.current(ctx, cssW, cssH, {
        time: (now - startTime) * 0.001,
        hover: hoverValRef.current,
        pulse: pulseValRef.current,
        color: cachedColor,
      });
    };

    const loop = (now: number) => {
      if (!inView || document.hidden || introPaused) {
        rafId = null;
        return;
      }
      renderFrame(now);
      if (!prefersReduced || hoverValRef.current > 0.01 || pulseValRef.current > 0.01) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null && inView && !introPaused) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    };
    kickLoopRef.current = startLoop;

    syncBufferSize();
    renderFrame(performance.now());

    const introObs = !isInsideIntro
      ? new MutationObserver(() => {
          const nextPaused = document.documentElement.getAttribute('data-intro') === 'hold';
          if (nextPaused !== introPaused) {
            introPaused = nextPaused;
            if (!introPaused && inView && !document.hidden) {
              if (prefersReduced) {
                renderFrame(performance.now());
              } else {
                startLoop();
              }
            }
          }
        })
      : null;
    if (introObs) {
      introObs.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-intro'],
      });
    }

    const resizeObs =
      fluid || width === undefined || height === undefined
        ? new ResizeObserver(() => {
            syncBufferSize();
            renderFrame(performance.now());
          })
        : null;
    if (resizeObs) resizeObs.observe(canvas);

    const viewObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView = entry.isIntersecting;
          if (inView && !introPaused) {
            if (prefersReduced) {
              renderFrame(performance.now());
            } else {
              startLoop();
            }
          }
        }
      },
      { rootMargin: '120px' }
    );
    viewObs.observe(canvas);

    const onVisibilityChange = () => {
      if (!document.hidden && inView && !introPaused && !prefersReduced) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (!prefersReduced && !introPaused) {
      startLoop();
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      introObs?.disconnect();
      resizeObs?.disconnect();
      viewObs.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [width, height, fluid]);

  const inlineStyle: React.CSSProperties = {
    display: 'block',
    ...(fluid
      ? {
          width: '100%',
          height: 'auto',
          ...(width && height ? { aspectRatio: `${width} / ${height}` } : {}),
        }
      : {
          ...(width !== undefined ? { width } : {}),
          ...(height !== undefined ? { height } : {}),
        }),
    ...style,
  };

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={inlineStyle}
      aria-hidden={ariaHidden}
      onPointerEnter={
        interactive
          ? () => {
              hoverTargetRef.current = 1;
              kickLoopRef.current?.();
            }
          : undefined
      }
      onPointerLeave={
        interactive
          ? () => {
              hoverTargetRef.current = 0;
              kickLoopRef.current?.();
            }
          : undefined
      }
      onClick={
        interactive
          ? () => {
              pulseValRef.current = 1;
              kickLoopRef.current?.();
            }
          : undefined
      }
    />
  );
};
