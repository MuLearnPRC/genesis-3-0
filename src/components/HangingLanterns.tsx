import React, { useState } from 'react';
import { ProceduralCanvas } from './ProceduralCanvas';
import './HangingLanterns.css';

type LanternSilhouette = 'cylindrical' | 'round' | 'accordion';

interface LanternConfig {
  id: string;
  side: 'left' | 'right';
  shape: LanternSilhouette;
  size: 'sm' | 'md' | 'lg';
  cordHeight: number;
  label: string;
  initialMode: 'amber' | 'crimson';
}

const LANTERN_DIMENSIONS: Record<LanternConfig['size'], { w: number; h: number }> = {
  sm: { w: 40, h: 64 },
  md: { w: 46, h: 73 },
  lg: { w: 52, h: 82 },
};

/* Paired 3 left + 3 right hanging down from the canopy with an inner lantern framing each side */
const LANTERNS: LanternConfig[] = [
  { id: 'l1', side: 'left', shape: 'cylindrical', size: 'sm', cordHeight: 62, label: 'East Outer Cylindrical Lantern', initialMode: 'amber' },
  { id: 'l2', side: 'left', shape: 'round', size: 'lg', cordHeight: 114, label: 'East Ribbed Blossom Lantern', initialMode: 'crimson' },
  { id: 'l3', side: 'left', shape: 'accordion', size: 'md', cordHeight: 84, label: 'East Inner Accordion Lantern', initialMode: 'amber' },
  { id: 'l4', side: 'right', shape: 'cylindrical', size: 'md', cordHeight: 82, label: 'West Inner Cylindrical Lantern', initialMode: 'crimson' },
  { id: 'l5', side: 'right', shape: 'accordion', size: 'lg', cordHeight: 112, label: 'West Accordion Lantern', initialMode: 'amber' },
  { id: 'l6', side: 'right', shape: 'round', size: 'sm', cordHeight: 60, label: 'West Outer Ribbed Blossom Lantern', initialMode: 'crimson' },
];

function drawLanternCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  shape: LanternSilhouette,
  mode: 'amber' | 'crimson',
  time: number,
  pulse: number,
  phaseOffset: number
) {
  ctx.save();
  ctx.scale(w / 64, h / 102);

  const isAmber = mode === 'amber';
  const flicker = 0.85 + 0.15 * Math.sin(time * 4.8 + phaseOffset) + pulse * 0.25;
  const tasselSway = Math.sin(time * 2.1 + phaseOffset) * 3.5;

  const bodyFill = isAmber ? '#255e67' : '#e07b63';
  const coreInner = isAmber ? '#eefdff' : '#fff0db';
  const coreOuter = isAmber ? 'rgba(110, 199, 207, 0)' : 'rgba(242, 155, 126, 0)';
  const coreMid = isAmber ? 'rgba(110, 199, 207, 0.88)' : 'rgba(245, 207, 171, 0.9)';

  // Outer City Pop neon chochin aura
  const aura = ctx.createRadialGradient(32, 39, 4, 32, 39, 30);
  aura.addColorStop(0, isAmber ? `rgba(110, 199, 207, ${0.42 * flicker})` : `rgba(242, 155, 126, ${0.44 * flicker})`);
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, 64, 102);

  // Dark slate & Apricot trim cap
  const drawCap = (y: number, capW: number, capH: number) => {
    const grad = ctx.createLinearGradient(32 - capW / 2, y, 32 + capW / 2, y);
    grad.addColorStop(0, '#132632');
    grad.addColorStop(0.5, '#f5cfab');
    grad.addColorStop(1, '#132632');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#dcd0ee';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(32 - capW / 2, y, capW, capH, 2.5);
    ctx.fill();
    ctx.stroke();
  };

  // Silk lantern silhouette by shape
  ctx.beginPath();
  if (shape === 'cylindrical') {
    ctx.moveTo(15, 14);
    ctx.quadraticCurveTo(32, 12, 49, 14);
    ctx.bezierCurveTo(52, 29, 52, 45, 49, 60);
    ctx.quadraticCurveTo(32, 62, 15, 60);
    ctx.bezierCurveTo(12, 45, 12, 29, 15, 14);
  } else if (shape === 'accordion') {
    ctx.moveTo(14, 14);
    ctx.quadraticCurveTo(32, 12, 50, 14);
    ctx.bezierCurveTo(54, 28, 54, 48, 50, 62);
    ctx.quadraticCurveTo(32, 64, 14, 62);
    ctx.bezierCurveTo(10, 48, 10, 28, 14, 14);
  } else {
    ctx.moveTo(16, 15);
    ctx.quadraticCurveTo(32, 13, 48, 15);
    ctx.bezierCurveTo(60, 27, 60, 51, 48, 63);
    ctx.quadraticCurveTo(32, 65, 16, 63);
    ctx.bezierCurveTo(4, 51, 4, 27, 16, 15);
  }
  ctx.closePath();

  const bodyGrad = ctx.createRadialGradient(32, 37, 3, 32, 37, 26);
  bodyGrad.addColorStop(0, isAmber ? '#489ba3' : '#f29b7e');
  bodyGrad.addColorStop(1, bodyFill);
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Procedural ribs
  ctx.strokeStyle = 'rgba(24, 16, 16, 0.54)';
  ctx.lineWidth = 1.25;
  ctx.lineCap = 'round';
  if (shape === 'cylindrical') {
    [23, 41].forEach((rx) => {
      const curve = rx < 32 ? -3 : 3;
      ctx.beginPath();
      ctx.moveTo(rx, 15);
      ctx.quadraticCurveTo(rx + curve, 37, rx, 59);
      ctx.stroke();
    });
  } else if (shape === 'accordion') {
    for (let y = 21; y <= 53; y += 8) {
      ctx.beginPath();
      ctx.moveTo(13, y);
      ctx.quadraticCurveTo(32, y + 2.2, 51, y);
      ctx.stroke();
    }
  } else {
    [-1, 0, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(32 + dir * 11, 15);
      ctx.bezierCurveTo(32 + dir * 17, 29, 32 + dir * 17, 49, 32 + dir * 11, 63);
      ctx.stroke();
    });
  }

  // Animated glowing flame core
  const coreGrad = ctx.createRadialGradient(32, 38, 1, 32, 38, 15 * flicker);
  coreGrad.addColorStop(0, coreInner);
  coreGrad.addColorStop(0.55, coreMid);
  coreGrad.addColorStop(1, coreOuter);
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.ellipse(32, 38, 11 * Math.min(1.2, flicker), 15 * Math.min(1.2, flicker), 0, 0, Math.PI * 2);
  ctx.fill();

  // Top & bottom caps
  drawCap(7, 26, 5.5);
  if (shape === 'round') {
    ctx.fillStyle = '#0d1b24';
    ctx.strokeStyle = '#f5cfab';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(17, 11.5, 30, 4.5, 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(19, 62, 26, 4.5, 2);
    ctx.fill();
    ctx.stroke();
  } else {
    drawCap(shape === 'accordion' ? 62 : 60, 26, 5.5);
  }

  // Swaying bottom tassel cord & bead
  const tasselTop = shape === 'round' ? 66.5 : 67;
  ctx.strokeStyle = isAmber ? '#6ec7cf' : '#dcd0ee';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(32, tasselTop);
  ctx.quadraticCurveTo(32 + tasselSway * 0.45, tasselTop + 13, 32 + tasselSway, tasselTop + 26);
  ctx.stroke();

  ctx.fillStyle = '#f5cfab';
  ctx.beginPath();
  ctx.arc(32 + tasselSway * 0.2, tasselTop + 4, 2.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export const HangingLanterns: React.FC = () => {
  const [modes, setModes] = useState<Record<string, 'amber' | 'crimson'>>(() =>
    Object.fromEntries(LANTERNS.map((l) => [l.id, l.initialMode]))
  );

  const toggleLantern = (id: string) => {
    setModes((prev) => ({
      ...prev,
      [id]: prev[id] === 'amber' ? 'crimson' : 'amber',
    }));
  };

  const renderGroup = (side: 'left' | 'right') =>
    LANTERNS.filter((l) => l.side === side).map((lantern, idx) => {
      const mode = modes[lantern.id];
      const dims = LANTERN_DIMENSIONS[lantern.size];
      const phaseOffset = idx * 1.4 + (side === 'right' ? 2.1 : 0);

      return (
        <button
          key={lantern.id}
          type="button"
          className={`lantern-unit lantern-${lantern.size} lantern-mode-${mode}`}
          style={
            {
              '--cord-h': `${lantern.cordHeight}px`,
              '--sway-delay': `${idx * -1.3}s`,
            } as React.CSSProperties
          }
          onClick={() => toggleLantern(lantern.id)}
          aria-pressed={mode === 'crimson'}
          aria-label={`${lantern.label} — click to toggle lantern glow`}
        >
          <span className="lantern-cord" aria-hidden="true" />
          <ProceduralCanvas
            width={dims.w}
            height={dims.h}
            className="lantern-canvas"
            interactive
            draw={(ctx, w, h, { time, pulse }) =>
              drawLanternCanvas(ctx, w, h, lantern.shape, mode, time, pulse, phaseOffset)
            }
          />
        </button>
      );
    });

  return (
    <div className="lantern-canopy">
      <div className="lantern-cable" aria-hidden="true" />
      <div className="lantern-wings">
        <div className="lantern-wing lantern-wing-left">{renderGroup('left')}</div>
        <div className="lantern-wing lantern-wing-right">{renderGroup('right')}</div>
      </div>
    </div>
  );
};
