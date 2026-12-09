import React from 'react';
import { ProceduralCanvas } from './ProceduralCanvas';

interface MotifProps {
  className?: string;
  size?: number;
  interactive?: boolean;
}

const TAU = Math.PI * 2;

function strokePolygon(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  close = true
) {
  if (pts.length === 0) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  if (close) ctx.closePath();
}

/** Folding Hand Fan (Shanzi) drawn procedurally with animated radiating ribs */
export const FoldingFanMotif: React.FC<MotifProps> = ({
  className = '',
  size = 96,
  interactive = true,
}) => {
  const height = Math.round(size * 0.62);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse, color }) => {
        const s = w / 120;
        ctx.save();
        ctx.scale(s, h / 74);

        const pivotX = 60;
        const pivotY = 64;
        const breathe = Math.sin(time * 1.4) * 0.03 + hover * 0.1 + pulse * 0.16;
        const span = 1.88 + breathe;
        const startA = -Math.PI / 2 - span / 2;
        const endA = -Math.PI / 2 + span / 2;
        const outerR = 54;
        const innerR = 20;

        // Fan silk canopy
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, outerR, startA, endA);
        ctx.arc(pivotX, pivotY, innerR, endA, startA, true);
        ctx.closePath();
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = color;
        ctx.fill();
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = '#5c2012';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner crimson lacquer band
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, outerR * 0.72, startA + 0.04, endA - 0.04);
        ctx.arc(pivotX, pivotY, innerR, endA - 0.04, startA + 0.04, true);
        ctx.closePath();
        ctx.globalAlpha = 0.34 + hover * 0.16;
        ctx.fillStyle = '#9e1b14';
        ctx.fill();

        // Procedural curved bamboo ribs + gold ember tip shimmer
        const ribs = 9;
        for (let i = 0; i < ribs; i += 1) {
          const frac = i / (ribs - 1);
          const angle = startA + (endA - startA) * frac;
          const sway = Math.sin(time * 2.1 + i * 0.55) * 0.015;
          const a = angle + sway;
          const tx = pivotX + Math.cos(a) * (outerR - 2);
          const ty = pivotY + Math.sin(a) * (outerR - 2);
          const mx = pivotX + Math.cos(a - 0.04) * (outerR * 0.56);
          const my = pivotY + Math.sin(a - 0.04) * (outerR * 0.56);

          ctx.beginPath();
          ctx.moveTo(pivotX, pivotY);
          ctx.quadraticCurveTo(mx, my, tx, ty);
          ctx.globalAlpha = 0.62;
          ctx.strokeStyle = '#6a1408';
          ctx.lineWidth = 1.45;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Subtle animated tip sparkle
          const glint = 0.25 + 0.55 * Math.max(0, Math.sin(time * 2.6 - i * 0.6 + pulse * 4));
          ctx.beginPath();
          ctx.arc(tx, ty, 1.3 + hover * 0.5, 0, TAU);
          ctx.globalAlpha = glint;
          ctx.fillStyle = '#fce18b';
          ctx.fill();
        }

        // Pivot rivet & guard arc
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 9, Math.PI, 0, true);
        ctx.globalAlpha = 0.95;
        ctx.strokeStyle = color;
        ctx.lineWidth = 3.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 3.1, 0, TAU);
        ctx.fillStyle = '#6a1408';
        ctx.fill();

        ctx.restore();
      }}
    />
  );
};

/** Traditional Octagonal Lattice Frame (Chuanghua) generated via 8-fold polar math */
export const OctagonFrameMotif: React.FC<MotifProps> = ({
  className = '',
  size = 84,
  interactive = true,
}) => (
  <ProceduralCanvas
    width={size}
    height={size}
    className={className}
    interactive={interactive}
    draw={(ctx, w, h, { time, hover, pulse, color }) => {
      const s = Math.min(w, h) / 100;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);

      const rot = Math.sin(time * 0.55) * 0.05 + hover * 0.35 + pulse * 0.78;
      const makeOctagon = (r: number, angleOffset: number): Array<[number, number]> =>
        Array.from({ length: 8 }, (_, k) => {
          const a = angleOffset + (k * TAU) / 8 + Math.PI / 8;
          return [Math.cos(a) * r, Math.sin(a) * r];
        });

      const outerPts = makeOctagon(47, rot);
      const innerPts = makeOctagon(38, rot);

      ctx.strokeStyle = color;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      strokePolygon(ctx, outerPts);
      ctx.globalAlpha = 0.92;
      ctx.lineWidth = 3;
      ctx.stroke();

      strokePolygon(ctx, innerPts);
      ctx.globalAlpha = 0.72 + hover * 0.2;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      // Corner bridge struts + orbiting vertex spark
      const activeIdx = ((time * 2.4) % 8 + 8) % 8;
      for (let k = 0; k < 8; k += 1) {
        ctx.beginPath();
        ctx.moveTo(outerPts[k][0], outerPts[k][1]);
        ctx.lineTo(innerPts[k][0], innerPts[k][1]);
        ctx.globalAlpha = 0.85;
        ctx.lineWidth = 2.1;
        ctx.stroke();

        const dist = Math.min(Math.abs(k - activeIdx), 8 - Math.abs(k - activeIdx));
        const glow = Math.max(0, 1 - dist * 0.7) * (0.55 + hover * 0.45 + pulse * 0.6);
        if (glow > 0.05) {
          ctx.beginPath();
          ctx.arc(outerPts[k][0], outerPts[k][1], 2.2 + glow * 1.4, 0, TAU);
          ctx.globalAlpha = glow;
          ctx.fillStyle = '#fce18b';
          ctx.fill();
        }
      }

      ctx.restore();
    }}
  />
);

/** Endless Knot (Pan Chang) rendered procedurally with traveling light pulse */
export const EndlessKnotMotif: React.FC<MotifProps> = ({
  className = '',
  size = 56,
  interactive = true,
}) => (
  <ProceduralCanvas
    width={size}
    height={size}
    className={className}
    interactive={interactive}
    draw={(ctx, w, h, { time, hover, pulse, color }) => {
      const s = Math.min(w, h) / 80;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);
      ctx.rotate(Math.PI / 4 + Math.sin(time * 0.8) * 0.04 + pulse * 0.6);
      ctx.translate(-26, -26);

      const drawPill = (x: number, y: number, pw: number, ph: number, r: number) => {
        ctx.beginPath();
        ctx.roundRect(x, y, pw, ph, r);
      };

      const pills: Array<[number, number, number, number]> = [
        [0, 10, 52, 10],
        [0, 32, 52, 10],
        [10, 0, 10, 52],
        [32, 0, 10, 52],
      ];

      ctx.strokeStyle = color;
      ctx.lineWidth = 3.2;
      pills.forEach(([x, y, pw, ph], idx) => {
        drawPill(x, y, pw, ph, 5);
        const wave = 0.72 + 0.28 * Math.sin(time * 2.2 - idx * 1.1 + pulse * 5);
        ctx.globalAlpha = Math.min(1, wave + hover * 0.2);
        ctx.stroke();
      });

      // Center diamond heart
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = hover > 0.2 ? '#fce18b' : color;
      ctx.fillRect(21, 21, 10, 10);

      ctx.restore();
    }}
  />
);

/** Linked Square-Hole Lucky Coins (Tongbao) with procedural metallic sheen */
export const LuckyCoinsMotif: React.FC<MotifProps> = ({
  className = '',
  size = 128,
  interactive = true,
}) => {
  const height = Math.round(size * 0.34);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse, color }) => {
        ctx.save();
        ctx.scale(w / 160, h / 54);

        const centers = [26, 62, 98, 134];
        centers.forEach((cx, idx) => {
          const cy = 27 + Math.sin(time * 1.8 + idx * 0.9) * (1.1 + hover * 1.2);
          const spinScale = 1 - Math.abs(Math.sin(time * 0.9 + idx * 0.7 + pulse * 3.1)) * (0.08 + pulse * 0.35);

          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(spinScale, 1);

          // Outer coin rim
          ctx.beginPath();
          ctx.arc(0, 0, 22, 0, TAU);
          ctx.globalAlpha = 0.92;
          ctx.fillStyle = color;
          ctx.fill();

          // Inner engraved ring
          ctx.beginPath();
          ctx.arc(0, 0, 17.5, 0, TAU);
          ctx.globalAlpha = 0.45;
          ctx.strokeStyle = '#7d1609';
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Traveling metallic highlight arc
          const sheenAngle = time * 1.6 + idx * 1.2;
          ctx.beginPath();
          ctx.arc(0, 0, 19, sheenAngle, sheenAngle + 1.05);
          ctx.globalAlpha = 0.45 + hover * 0.35;
          ctx.strokeStyle = '#fff5cc';
          ctx.lineWidth = 1.5;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Square hole (Fang Kong)
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = '#7d1609';
          ctx.fillRect(-6, -6, 12, 12);

          ctx.restore();
        });

        ctx.restore();
      }}
    />
  );
};

/** Traditional Gold Ingot (Yuanbao) with procedural shimmer & rising gold sparks */
export const GoldIngotMotif: React.FC<MotifProps> = ({
  className = '',
  size = 64,
  interactive = true,
}) => {
  const height = Math.round(size * 0.72);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse, color }) => {
        ctx.save();
        ctx.scale(w / 90, h / 65);

        const bob = Math.sin(time * 1.6) * 1.4 - pulse * 3;
        ctx.translate(0, bob);

        // Top mound
        ctx.beginPath();
        ctx.ellipse(45, 22, 18, 12, 0, 0, TAU);
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = color;
        ctx.fill();

        // Boat-shaped ingot hull
        ctx.beginPath();
        ctx.moveTo(8, 22);
        ctx.bezierCurveTo(20, 34, 70, 34, 82, 22);
        ctx.bezierCurveTo(80, 46, 66, 58, 45, 58);
        ctx.bezierCurveTo(24, 58, 10, 46, 8, 22);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();

        // Specular crease
        ctx.beginPath();
        ctx.moveTo(15, 26);
        ctx.bezierCurveTo(28, 36, 62, 36, 75, 26);
        ctx.globalAlpha = 0.52;
        ctx.strokeStyle = '#7d1609';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Rising procedural gold spark motes
        for (let i = 0; i < 4; i += 1) {
          const phase = ((time * 0.8 + i * 0.25) % 1);
          const sx = 24 + i * 14 + Math.sin(time * 2 + i) * 3;
          const sy = 16 - phase * (12 + hover * 6);
          ctx.beginPath();
          ctx.arc(sx, sy, 1.3 + hover * 0.5, 0, TAU);
          ctx.globalAlpha = Math.sin(phase * Math.PI) * (0.55 + hover * 0.4);
          ctx.fillStyle = '#fce18b';
          ctx.fill();
        }

        ctx.restore();
      }}
    />
  );
};

/** Plum Blossom Rosette generated via 5-fold polar petal math */
export const PlumRosetteMotif: React.FC<MotifProps> = ({
  className = '',
  size = 48,
  interactive = true,
}) => (
  <ProceduralCanvas
    width={size}
    height={size}
    className={className}
    interactive={interactive}
    draw={(ctx, w, h, { time, hover, pulse, color }) => {
      const s = Math.min(w, h) / 64;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);

      const spin = time * 0.18 + hover * 0.6 + pulse * 1.4;
      const scale = 1 + Math.sin(time * 1.8) * 0.03 + hover * 0.08;
      ctx.rotate(spin);
      ctx.scale(scale, scale);

      for (let i = 0; i < 5; i += 1) {
        const a = (i * TAU) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 14, Math.sin(a) * 14, 11.4, 0, TAU);
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = color;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, TAU);
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = '#9e1b14';
      ctx.fill();

      for (let i = 0; i < 8; i += 1) {
        const a = (i * TAU) / 8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
        ctx.globalAlpha = 0.68;
        ctx.strokeStyle = '#fff8ee';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(Math.cos(a) * 12.2, Math.sin(a) * 12.2, 1.3, 0, TAU);
        ctx.fillStyle = '#fce18b';
        ctx.fill();
      }

      ctx.restore();
    }}
  />
);

/** Radial Starburst Firework computed via trigonometric ray expansion */
export const StarburstMotif: React.FC<MotifProps> = ({
  className = '',
  size = 84,
  interactive = true,
}) => (
  <ProceduralCanvas
    width={size}
    height={size}
    className={className}
    interactive={interactive}
    draw={(ctx, w, h, { time, hover, pulse, color }) => {
      const s = Math.min(w, h) / 100;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);

      const rays = 20;
      const rot = time * 0.14 + pulse * 0.8;
      ctx.rotate(rot);

      for (let i = 0; i < rays; i += 1) {
        const a = (i * TAU) / rays;
        const pulseWave = Math.sin(time * 3.1 - i * 0.65) * 2.5 + pulse * 7;
        const inner = (i % 2 === 0 ? 11 : 15) + pulse * 3;
        const outer = (i % 2 === 0 ? 45 : 35) + pulseWave + hover * 4;

        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
        ctx.globalAlpha = 0.72 + 0.25 * Math.sin(time * 2.4 + i);
        ctx.strokeStyle = i % 2 === 0 ? color : '#fce18b';
        ctx.lineWidth = i % 2 === 0 ? 2.2 : 1.4;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(0, 0, 4.8 + hover * 1.2 + pulse * 2, 0, TAU);
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = color;
      ctx.fill();

      ctx.restore();
    }}
  />
);

/** Curled Auspicious Cloud (Xiangyun) generated with mathematical spirals */
export const AuspiciousCloudMotif: React.FC<MotifProps> = ({
  className = '',
  size = 120,
  interactive = true,
}) => {
  const height = Math.round(size * 0.48);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse, color }) => {
        ctx.save();
        ctx.scale(w / 150, h / 72);

        const drift = Math.sin(time * 1.1) * 2.5 + hover * 2;
        ctx.translate(drift, Math.cos(time * 0.9) * 1.4 - pulse * 2);

        // Cloud silhouette
        ctx.beginPath();
        ctx.moveTo(18, 54);
        ctx.bezierCurveTo(12, 44, 22, 32, 36, 35);
        ctx.bezierCurveTo(44, 16, 74, 10, 92, 26);
        ctx.bezierCurveTo(106, 16, 134, 22, 134, 40);
        ctx.bezierCurveTo(134, 52, 120, 58, 108, 54);
        ctx.bezierCurveTo(98, 62, 76, 62, 64, 54);
        ctx.bezierCurveTo(50, 62, 28, 60, 18, 54);
        ctx.closePath();

        ctx.globalAlpha = 0.88;
        ctx.fillStyle = color;
        ctx.fill();
        ctx.globalAlpha = 0.38;
        ctx.strokeStyle = '#5c2012';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Algorithmic logarithmic spirals for left & right cloud curls
        const drawSpiral = (cx: number, cy: number, dir: number) => {
          ctx.beginPath();
          const steps = 28;
          for (let i = 0; i <= steps; i += 1) {
            const theta = (i / steps) * Math.PI * 2.2;
            const r = 1.2 + (i / steps) * 7.2;
            const px = cx + Math.cos(theta * dir + time * 0.6 * dir) * r;
            const py = cy + Math.sin(theta * dir + time * 0.6 * dir) * r * 0.78;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.globalAlpha = 0.68;
          ctx.strokeStyle = '#7d1609';
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          ctx.stroke();
        };

        drawSpiral(40, 44, 1);
        drawSpiral(108, 44, -1);

        ctx.restore();
      }}
    />
  );
};

/** Bamboo Stalk Motif swaying procedurally in sine-wave wind */
export const BambooStalkMotif: React.FC<MotifProps> = ({
  className = '',
  size = 72,
  interactive = true,
}) => {
  const height = Math.round(size * 2.5);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse, color }) => {
        ctx.save();
        ctx.scale(w / 80, h / 200);

        const swayAmp = 2.4 + hover * 3.5 + pulse * 5;
        const segments = [18, 62, 106, 150];

        segments.forEach((y, idx) => {
          const offsetTop = Math.sin(time * 1.4 - idx * 0.45) * swayAmp * (1 - idx * 0.18);
          const offsetBot = Math.sin(time * 1.4 - (idx + 1) * 0.45) * swayAmp * (1 - (idx + 1) * 0.18);

          ctx.beginPath();
          ctx.moveTo(34 + offsetTop, y);
          ctx.quadraticCurveTo(35.5 + (offsetTop + offsetBot) * 0.5, y + 19, 34 + offsetBot, y + 38);
          ctx.lineTo(46 + offsetBot, y + 38);
          ctx.quadraticCurveTo(44.5 + (offsetTop + offsetBot) * 0.5, y + 19, 46 + offsetTop, y);
          ctx.closePath();
          ctx.globalAlpha = 0.84;
          ctx.fillStyle = color;
          ctx.fill();

          // Bamboo node ring
          ctx.beginPath();
          ctx.moveTo(30 + offsetTop, y - 2);
          ctx.quadraticCurveTo(40 + offsetTop, y - 4, 50 + offsetTop, y - 2);
          ctx.quadraticCurveTo(40 + offsetTop, y + 1.5, 30 + offsetTop, y - 2);
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = color;
          ctx.fill();
        });

        const drawLeaf = (x: number, y: number, dir: number, phase: number, alpha: number) => {
          const flutter = Math.sin(time * 2.1 + phase) * (0.08 + hover * 0.12);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(flutter);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(dir * 20, -18, dir * 29, -9);
          ctx.quadraticCurveTo(dir * 16, 5, 0, 2);
          ctx.closePath();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.fill();
          ctx.restore();
        };

        drawLeaf(46, 60, 1, 0.2, 0.92);
        drawLeaf(46, 66, 1, 1.1, 0.78);
        drawLeaf(34, 104, -1, 2.0, 0.92);
        drawLeaf(34, 148, -1, 2.8, 0.78);

        ctx.restore();
      }}
    />
  );
};

/** Procedural Japanese Sumi-e Enso (円相) Zen Ink Circle rendered with brush stamps */
export const EnsoMotif: React.FC<MotifProps> = ({
  className = '',
  size = 180,
  interactive = true,
}) => (
  <ProceduralCanvas
    width={size}
    height={size}
    className={className}
    interactive={interactive}
    draw={(ctx, w, h, { time, hover, pulse, color }) => {
      const s = Math.min(w, h) / 200;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);

      const steps = 110;
      const sweepOffset = time * 0.18 + hover * 0.25;
      const drawProgress = pulse > 0.02 ? 1 - pulse * 0.85 : 1;
      const activeSteps = Math.max(12, Math.floor(steps * drawProgress));

      ctx.fillStyle = color;
      for (let i = 0; i <= activeSteps; i += 1) {
        const u = i / steps;
        const angle = -Math.PI * 0.36 + u * Math.PI * 1.84 + sweepOffset;
        const radius = 69 + Math.sin(u * Math.PI * 3 + 0.4) * 2.4;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        const envelope = Math.sin(u * Math.PI);
        const brushR = 2.2 + Math.pow(envelope, 0.65) * 6.8 + hover * 0.8;

        ctx.globalAlpha = 0.28 + envelope * 0.56;
        ctx.beginPath();
        ctx.arc(px, py, brushR, 0, TAU);
        ctx.fill();
      }

      // Dry-brush trailing bristle arc
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.arc(0, 0, 74, -Math.PI * 0.34 + sweepOffset, -Math.PI * 0.06 + sweepOffset);
      ctx.stroke();

      ctx.restore();
    }}
  />
);

/** Procedural Tapered Sumi-e Horizontal Ink Brush Sweep */
export const SumiBrushStrokeMotif: React.FC<MotifProps> = ({
  className = '',
  size = 220,
  interactive = true,
}) => {
  const height = Math.round(size * 0.12);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse, color }) => {
        ctx.save();
        ctx.scale(w / 240, h / 28);

        const particles = 56;
        const waveShift = Math.sin(time * 1.3) * 0.8;

        for (let i = 0; i <= particles; i += 1) {
          const u = i / particles;
          const x = 8 + u * 226;
          const y = 14.5 - Math.sin(u * Math.PI) * 2.6 + waveShift;
          const thickness = 0.8 + Math.sin(u * Math.PI) * (4.4 + hover * 1.2 + pulse * 2);

          ctx.globalAlpha = 0.24 + Math.sin(u * Math.PI) * 0.52;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.ellipse(x, y, 4.8, thickness, 0, 0, TAU);
          ctx.fill();
        }

        // Subtle dry-brush gold shimmer underline
        ctx.beginPath();
        ctx.moveTo(24, 18);
        ctx.quadraticCurveTo(120, 22, 216, 17);
        ctx.globalAlpha = 0.35 + hover * 0.3;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.restore();
      }}
    />
  );
};
