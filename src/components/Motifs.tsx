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

/** Japanese Sensu (扇子) Folding Fan with City Pop Sunset & Mt. Fuji wave motif */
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
      draw={(ctx, w, h, { time, hover, pulse }) => {
        ctx.save();
        ctx.scale(w / 120, h / 74);

        const pivotX = 60;
        const pivotY = 64;
        const breathe = Math.sin(time * 1.4) * 0.03 + hover * 0.1 + pulse * 0.16;
        const span = 1.9 + breathe;
        const startA = -Math.PI / 2 - span / 2;
        const endA = -Math.PI / 2 + span / 2;
        const outerR = 54;
        const innerR = 17;

        ctx.beginPath();
        ctx.arc(pivotX, pivotY, outerR, startA, endA);
        ctx.arc(pivotX, pivotY, innerR, endA, startA, true);
        ctx.closePath();

        // City Pop Sunset Fan Gradient (Apricot -> Peach -> Pastel Lavender -> Teal)
        const grad = ctx.createLinearGradient(60, 10, 60, 58);
        grad.addColorStop(0, '#f5cfab');
        grad.addColorStop(0.38, '#f29b7e');
        grad.addColorStop(0.74, '#dcd0ee');
        grad.addColorStop(1, '#489ba3');
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle = '#f5cfab';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Clipped sunset disc & twin sea horizon lines inside fan
        ctx.save();
        ctx.clip();
        ctx.beginPath();
        ctx.arc(60, 31, 13, 0, TAU);
        ctx.fillStyle = 'rgba(255, 244, 228, 0.72)';
        ctx.fill();

        for (let i = 0; i < 3; i += 1) {
          ctx.fillStyle = '#172e3d';
          ctx.fillRect(10, 34 + i * 4.5, 100, 1.5);
        }
        ctx.restore();

        // Bamboo fan ribs radiating from pivot
        const ribs = 11;
        for (let i = 0; i <= ribs; i += 1) {
          const a = startA + (span * i) / ribs;
          const ripple = Math.sin(time * 2.5 - i * 0.4) * 0.12;
          ctx.beginPath();
          ctx.moveTo(pivotX + Math.cos(a) * 6, pivotY + Math.sin(a) * 6);
          ctx.lineTo(pivotX + Math.cos(a) * (outerR - 2), pivotY + Math.sin(a) * (outerR - 2));
          ctx.globalAlpha = 0.5 + ripple + hover * 0.2;
          ctx.strokeStyle = i === 0 || i === ribs ? '#f5cfab' : '#0d1b24';
          ctx.lineWidth = i === 0 || i === ribs ? 2.4 : 1.15;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Pivot rivet & tassel
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 4.2, 0, TAU);
        ctx.fillStyle = '#f29b7e';
        ctx.fill();
        ctx.strokeStyle = '#0d1b24';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.restore();
      }}
    />
  );
};



/** Retro Chrome & Teal Octagon Frame (Asanoha-inspired Neon Seal) */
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
      ctx.strokeStyle = '#6ec7cf';
      ctx.lineWidth = 1.9;
      ctx.stroke();

      const activeIdx = ((time * 2.4) % 8 + 8) % 8;
      for (let k = 0; k < 8; k += 1) {
        ctx.beginPath();
        ctx.moveTo(outerPts[k][0], outerPts[k][1]);
        ctx.lineTo(innerPts[k][0], innerPts[k][1]);
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();

        const dist = Math.min(Math.abs(k - activeIdx), 8 - Math.abs(k - activeIdx));
        const glow = Math.max(0, 1 - dist * 0.7) * (0.55 + hover * 0.45 + pulse * 0.6);
        if (glow > 0.05) {
          ctx.beginPath();
          ctx.arc(outerPts[k][0], outerPts[k][1], 2.2 + glow * 1.4, 0, TAU);
          ctx.globalAlpha = glow;
          ctx.fillStyle = '#dcd0ee';
          ctx.fill();
        }
      }

      ctx.restore();
    }}
  />
);

/** Minimalist Japanese Neon Torii Gate (鳥居) & City Pop Sun Crest */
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
    draw={(ctx, w, h, { time, hover, pulse }) => {
      const s = Math.min(w, h) / 72;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);
      const bob = Math.sin(time * 1.4) * 1.1 - pulse * 2.2;
      ctx.translate(-36, -36 + bob);

      // Striped City Pop Sunset Halo behind Torii
      ctx.save();
      ctx.beginPath();
      ctx.arc(36, 30, 17 + hover * 1.8, 0, TAU);
      ctx.clip();
      const sunGrad = ctx.createLinearGradient(0, 13, 0, 47);
      sunGrad.addColorStop(0, '#f5cfab');
      sunGrad.addColorStop(0.55, '#f29b7e');
      sunGrad.addColorStop(1, '#dcd0ee');
      ctx.globalAlpha = 0.45 + hover * 0.25;
      ctx.fillStyle = sunGrad;
      ctx.fillRect(18, 12, 36, 36);
      ctx.fillStyle = '#0d1b24';
      ctx.fillRect(18, 32, 36, 1.8);
      ctx.fillRect(18, 37, 36, 2.4);
      ctx.restore();

      // Pillars (Hashira)
      ctx.globalAlpha = 0.96;
      ctx.fillStyle = '#f29b7e';
      ctx.beginPath();
      ctx.roundRect(17.5, 22, 5.5, 36, 2);
      ctx.roundRect(49, 22, 5.5, 36, 2);
      ctx.fill();

      // Pillar bases (Kamebara)
      ctx.fillStyle = '#489ba3';
      ctx.fillRect(15.5, 54, 9.5, 4.5);
      ctx.fillRect(47, 54, 9.5, 4.5);

      // Top Curved Lintel (Kasagi & Shimaki)
      ctx.fillStyle = '#f29b7e';
      ctx.strokeStyle = '#f5cfab';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(6, 14);
      ctx.quadraticCurveTo(36, 20.5, 66, 14);
      ctx.lineTo(63, 22);
      ctx.quadraticCurveTo(36, 27, 9, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tie Beam (Nuki), Center Tablet (Gakuzuka) & Shimenawa accents
      ctx.fillStyle = '#f5cfab';
      ctx.beginPath();
      ctx.roundRect(12, 28.5, 48, 4.2, 2);
      ctx.fill();

      ctx.fillStyle = '#6ec7cf';
      ctx.fillRect(33.5, 22, 5, 8);

      // Paper Shide zigzag charm hanging subtly from center beam
      ctx.fillStyle = '#f6f1fa';
      ctx.beginPath();
      ctx.moveTo(27, 32.5);
      ctx.lineTo(29.5, 36);
      ctx.lineTo(27.5, 39);
      ctx.lineTo(25.5, 36);
      ctx.closePath();
      ctx.moveTo(45, 32.5);
      ctx.lineTo(47.5, 36);
      ctx.lineTo(45.5, 39);
      ctx.lineTo(43.5, 36);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }}
  />
);

/** Retro Japanese City Pop 7-Inch Vinyl Quartet with Glowing Center Labels */
export const LuckyCoinsMotif: React.FC<MotifProps> = ({
  className = '',
  size = 128,
  interactive = true,
}) => {
  const height = Math.round(size * 0.34);
  const labelColors = ['#f29b7e', '#6ec7cf', '#f5cfab', '#dcd0ee'];
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse }) => {
        ctx.save();
        ctx.scale(w / 160, h / 54);

        const centers = [26, 62, 98, 134];
        centers.forEach((cx, idx) => {
          const cy = 27 + Math.sin(time * 2.1 + idx * 0.85) * (1.2 + hover * 1.4);
          const spin = time * (1.2 + hover * 1.5) + idx * 0.8 + pulse * 3.1;

          ctx.save();
          ctx.translate(cx, cy);

          // Deep Indigo-Teal Vinyl Record Disc
          ctx.beginPath();
          ctx.arc(0, 0, 21.5, 0, TAU);
          ctx.globalAlpha = 0.94;
          ctx.fillStyle = '#0d1b24';
          ctx.fill();
          ctx.strokeStyle = 'rgba(110, 199, 207, 0.55)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Microgrooves
          ctx.strokeStyle = 'rgba(220, 208, 238, 0.24)';
          ctx.lineWidth = 0.85;
          for (let r = 13; r <= 18; r += 2.5) {
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, TAU);
            ctx.stroke();
          }

          // Specular vinyl glint
          ctx.beginPath();
          ctx.arc(0, 0, 16, spin, spin + 0.9);
          ctx.strokeStyle = '#f5cfab';
          ctx.globalAlpha = 0.55 + hover * 0.35;
          ctx.lineWidth = 1.4;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Colored City Pop Record Label
          ctx.beginPath();
          ctx.arc(0, 0, 8.8, 0, TAU);
          ctx.globalAlpha = 0.96;
          ctx.fillStyle = labelColors[idx % labelColors.length];
          ctx.fill();

          // Spindle Hole
          ctx.beginPath();
          ctx.arc(0, 0, 2.2, 0, TAU);
          ctx.fillStyle = '#0d1b24';
          ctx.fill();

          ctx.restore();
        });

        ctx.restore();
      }}
    />
  );
};



/** Retro 80s Japanese City Pop Cassette Tape with Spinning Spools */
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
      draw={(ctx, w, h, { time, hover, pulse }) => {
        ctx.save();
        ctx.scale(w / 90, h / 65);

        const bob = Math.sin(time * 1.6) * 1.3 - pulse * 2.5;
        ctx.translate(0, bob);

        // Outer Cassette Shell
        ctx.beginPath();
        ctx.roundRect(10, 15, 70, 42, 5);
        ctx.fillStyle = '#172e3d';
        ctx.fill();
        ctx.strokeStyle = '#f5cfab';
        ctx.lineWidth = 2;
        ctx.stroke();

        // City Pop Sunset Label Band
        ctx.beginPath();
        ctx.roundRect(16, 20, 58, 21, 3);
        const labelGrad = ctx.createLinearGradient(16, 20, 74, 41);
        labelGrad.addColorStop(0, '#f29b7e');
        labelGrad.addColorStop(0.55, '#f5cfab');
        labelGrad.addColorStop(1, '#dcd0ee');
        ctx.fillStyle = labelGrad;
        ctx.fill();

        // Center Tape Window
        ctx.beginPath();
        ctx.roundRect(26, 25, 38, 11, 5.5);
        ctx.fillStyle = '#0d1b24';
        ctx.fill();

        // Twin Spinning Reels
        const spoolAngle = time * (2.6 + hover * 3 + pulse * 5);
        [33, 57].forEach((sx) => {
          ctx.save();
          ctx.translate(sx, 30.5);
          ctx.rotate(spoolAngle);
          ctx.beginPath();
          ctx.arc(0, 0, 4.1, 0, TAU);
          ctx.fillStyle = '#6ec7cf';
          ctx.fill();
          ctx.strokeStyle = '#0d1b24';
          ctx.lineWidth = 1.2;
          for (let spoke = 0; spoke < 3; spoke += 1) {
            const a = (spoke * TAU) / 3;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(a) * 3.8, Math.sin(a) * 3.8);
            ctx.stroke();
          }
          ctx.restore();
        });

        // Bottom Trapezoid Tape Bridge
        ctx.beginPath();
        ctx.moveTo(24, 57);
        ctx.lineTo(29, 46);
        ctx.lineTo(61, 46);
        ctx.lineTo(66, 57);
        ctx.closePath();
        ctx.fillStyle = '#489ba3';
        ctx.fill();

        // Floating Neon Sparkles
        for (let i = 0; i < 3; i += 1) {
          const phase = (time * 0.8 + i * 0.33) % 1;
          const sx = 24 + i * 20 + Math.sin(time * 2 + i) * 3;
          const sy = 12 - phase * (10 + hover * 4);
          ctx.beginPath();
          ctx.arc(sx, sy, 1.4 + hover * 0.5, 0, TAU);
          ctx.globalAlpha = Math.sin(phase * Math.PI) * (0.65 + hover * 0.35);
          ctx.fillStyle = i % 2 === 0 ? '#f5cfab' : '#6ec7cf';
          ctx.fill();
        }

        ctx.restore();
      }}
    />
  );
};



/** 5-Petal Notched Japanese Sakura Blossom (桜) generated via polar petal math */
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
    draw={(ctx, w, h, { time, hover, pulse }) => {
      const s = Math.min(w, h) / 64;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);

      const spin = time * 0.16 + hover * 0.55 + pulse * 1.4;
      const scale = 1 + Math.sin(time * 1.8) * 0.03 + hover * 0.08;
      ctx.rotate(spin);
      ctx.scale(scale, scale);

      for (let i = 0; i < 5; i += 1) {
        const a = (i * TAU) / 5 - Math.PI / 2;
        ctx.save();
        ctx.rotate(a);
        // Notched Sakura petal shape
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.bezierCurveTo(-11, -9, -12, -23, -3.6, -26);
        ctx.lineTo(0, -21.8);
        ctx.lineTo(3.6, -26);
        ctx.bezierCurveTo(12, -23, 11, -9, 0, -3);
        ctx.closePath();

        const petalGrad = ctx.createLinearGradient(0, -4, 0, -26);
        petalGrad.addColorStop(0, '#f29b7e');
        petalGrad.addColorStop(0.55, '#dcd0ee');
        petalGrad.addColorStop(1, '#fff2fa');
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = petalGrad;
        ctx.fill();
        ctx.restore();
      }

      ctx.beginPath();
      ctx.arc(0, 0, 5.4, 0, TAU);
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = '#0d1b24';
      ctx.fill();

      for (let i = 0; i < 8; i += 1) {
        const a = (i * TAU) / 8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 10.5, Math.sin(a) * 10.5);
        ctx.globalAlpha = 0.72;
        ctx.strokeStyle = '#f5cfab';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(Math.cos(a) * 10.8, Math.sin(a) * 10.8, 1.3, 0, TAU);
        ctx.fillStyle = '#6ec7cf';
        ctx.fill();
      }

      ctx.restore();
    }}
  />
);

/** 80s Japanese City Pop Chrome Sparkle & Starburst Rays */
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

      const rayColors = ['#f29b7e', '#6ec7cf', '#dcd0ee', '#f5cfab'];
      for (let i = 0; i < rays; i += 1) {
        const a = (i * TAU) / rays;
        const pulseWave = Math.sin(time * 3.1 - i * 0.65) * 2.5 + pulse * 7;
        const inner = (i % 2 === 0 ? 11 : 15) + pulse * 3;
        const outer = (i % 2 === 0 ? 45 : 35) + pulseWave + hover * 4;

        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
        ctx.globalAlpha = 0.72 + 0.25 * Math.sin(time * 2.4 + i);
        ctx.strokeStyle = i % 2 === 0 ? rayColors[i % rayColors.length] : color;
        ctx.lineWidth = i % 2 === 0 ? 2.2 : 1.35;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(0, 0, 4.8 + hover * 1.2 + pulse * 2, 0, TAU);
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = '#f5cfab';
      ctx.fill();

      ctx.restore();
    }}
  />
);

/** City Pop Pastel Twilight Cloud & Retro Horizon Band */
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

        // Layered Sunset Pastel Cloud
        ctx.beginPath();
        ctx.moveTo(18, 54);
        ctx.bezierCurveTo(12, 44, 22, 32, 36, 35);
        ctx.bezierCurveTo(44, 16, 74, 10, 92, 26);
        ctx.bezierCurveTo(106, 16, 134, 22, 134, 40);
        ctx.bezierCurveTo(134, 52, 120, 58, 108, 54);
        ctx.bezierCurveTo(98, 62, 76, 62, 64, 54);
        ctx.bezierCurveTo(50, 62, 28, 60, 18, 54);
        ctx.closePath();

        const cloudGrad = ctx.createLinearGradient(20, 14, 130, 58);
        cloudGrad.addColorStop(0, '#f5cfab');
        cloudGrad.addColorStop(0.5, '#f29b7e');
        cloudGrad.addColorStop(1, '#dcd0ee');
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = cloudGrad;
        ctx.fill();

        ctx.globalAlpha = 0.48;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Retro City Pop horizontal cloud highlight bands
        ctx.strokeStyle = '#172e3d';
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(32, 44);
        ctx.lineTo(118, 44);
        ctx.moveTo(46, 50);
        ctx.lineTo(104, 50);
        ctx.stroke();

        ctx.restore();
      }}
    />
  );
};



/** Coastal City Bamboo (Take) swaying softly in ocean breeze */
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

          ctx.beginPath();
          ctx.moveTo(30 + offsetTop, y - 2);
          ctx.quadraticCurveTo(40 + offsetTop, y - 4, 50 + offsetTop, y - 2);
          ctx.quadraticCurveTo(40 + offsetTop, y + 1.5, 30 + offsetTop, y - 2);
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = '#dcd0ee';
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



/** 80s Japanese City Pop Striped Retro Sunset Sun Disc */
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
    draw={(ctx, w, h, { time, hover, pulse }) => {
      const s = Math.min(w, h) / 200;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);

      const scalePulse = 1 + Math.sin(time * 1.2) * 0.015 + hover * 0.04 + pulse * 0.08;
      ctx.scale(scalePulse, scalePulse);

      // Outer City Pop Teal/Lavender Atmosphere Ring
      ctx.beginPath();
      ctx.arc(0, 0, 82, 0, TAU);
      ctx.strokeStyle = 'rgba(110, 199, 207, 0.55)';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Sun Disc Clipped with Retro Horizontal Scanline Slices
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, 72, 0, TAU);
      ctx.clip();

      const sunGrad = ctx.createLinearGradient(0, -72, 0, 72);
      sunGrad.addColorStop(0, '#f5cfab');
      sunGrad.addColorStop(0.5, '#f29b7e');
      sunGrad.addColorStop(1, '#dcd0ee');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(-74, -74, 148, 148);

      // Progressive horizontal 80s slices in lower half
      ctx.globalCompositeOperation = 'destination-out';
      const scanOffset = (time * 8) % 14;
      const slices = [6, 16, 28, 42, 58];
      slices.forEach((baseY, idx) => {
        const y = baseY + scanOffset * 0.18;
        const barH = 2.2 + idx * 1.45;
        ctx.fillRect(-76, y, 152, barH);
      });
      ctx.restore();

      ctx.restore();
    }}
  />
);

/** City Pop Neon Wave Underline Sweep */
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
      draw={(ctx, w, h, { time, hover, pulse }) => {
        ctx.save();
        ctx.scale(w / 240, h / 28);

        const waveShift = Math.sin(time * 1.4) * 0.8;
        const grad = ctx.createLinearGradient(10, 0, 230, 0);
        grad.addColorStop(0, 'rgba(110, 199, 207, 0)');
        grad.addColorStop(0.22, '#6ec7cf');
        grad.addColorStop(0.52, '#f29b7e');
        grad.addColorStop(0.78, '#dcd0ee');
        grad.addColorStop(1, 'rgba(220, 208, 238, 0)');

        ctx.beginPath();
        ctx.moveTo(10, 14 + waveShift);
        ctx.quadraticCurveTo(120, 8 - hover * 2 - pulse * 3, 230, 14 + waveShift);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3.6 + hover * 1.4;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(36, 20);
        ctx.quadraticCurveTo(120, 23, 204, 19);
        ctx.globalAlpha = 0.5 + hover * 0.3;
        ctx.strokeStyle = '#f5cfab';
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.restore();
      }}
    />
  );
};



/** Japanese Origami Crane (Orizuru 折り鶴) with gently flapping geometric folds */
export const OrizuruMotif: React.FC<MotifProps> = ({
  className = '',
  size = 84,
  interactive = true,
}) => (
  <ProceduralCanvas
    width={size}
    height={size}
    className={className}
    interactive={interactive}
    draw={(ctx, w, h, { time, hover, pulse }) => {
      const s = Math.min(w, h) / 100;
      ctx.save();
      ctx.translate(w / 2, h / 2 + Math.sin(time * 1.5) * 2.5 - pulse * 4);
      ctx.scale(s, s);

      const flap = Math.sin(time * 2.6 + hover * 2) * (6 + hover * 5 + pulse * 8);

      // Back Wing (Pastel Lavender)
      ctx.fillStyle = '#dcd0ee';
      ctx.strokeStyle = '#172e3d';
      ctx.lineWidth = 1.4;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-4, -2);
      ctx.lineTo(-28, -36 - flap * 0.7);
      ctx.lineTo(14, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tail Spike (Ocean Teal)
      ctx.fillStyle = '#6ec7cf';
      ctx.beginPath();
      ctx.moveTo(-4, 6);
      ctx.lineTo(-36, -24 + flap * 0.2);
      ctx.lineTo(-14, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Central Body Diamond (Warm Apricot)
      ctx.fillStyle = '#f5cfab';
      ctx.beginPath();
      ctx.moveTo(-14, 14);
      ctx.lineTo(0, -8);
      ctx.lineTo(22, 4);
      ctx.lineTo(6, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Neck & Folded Crane Head (Sunset Peach)
      ctx.fillStyle = '#f29b7e';
      ctx.beginPath();
      ctx.moveTo(14, 10);
      ctx.lineTo(28, -22);
      ctx.lineTo(39, -15);
      ctx.lineTo(31, -12);
      ctx.lineTo(20, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Fore Wing (Sunset Peach -> Apricot gradient)
      const wingGrad = ctx.createLinearGradient(-16, -28, 12, 16);
      wingGrad.addColorStop(0, '#f5cfab');
      wingGrad.addColorStop(1, '#f29b7e');
      ctx.fillStyle = wingGrad;
      ctx.beginPath();
      ctx.moveTo(-10, 10);
      ctx.lineTo(-6, -34 + flap);
      ctx.lineTo(20, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }}
  />
);

/** Japanese Koinobori (鯉のぼり) Carp Windsock Streamer fluttering in City Pop breeze */
export const KoinoboriMotif: React.FC<MotifProps> = ({
  className = '',
  size = 110,
  interactive = true,
}) => {
  const height = Math.round(size * 0.9);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse }) => {
        ctx.save();
        ctx.scale(w / 120, h / 108);

        // Bamboo Pole & Golden Yaguruma Pinwheel
        ctx.strokeStyle = '#f5cfab';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(18, 10);
        ctx.lineTo(18, 100);
        ctx.stroke();

        ctx.save();
        ctx.translate(18, 10);
        ctx.rotate(time * 2.8);
        ctx.strokeStyle = '#6ec7cf';
        ctx.lineWidth = 1.4;
        for (let r = 0; r < 6; r += 1) {
          const a = (r * TAU) / 6;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * 6.5, Math.sin(a) * 6.5);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 2.3, 0, TAU);
        ctx.fillStyle = '#f29b7e';
        ctx.fill();
        ctx.restore();

        const drawCarp = (y: number, scale: number, primary: string, secondary: string, phase: number) => {
          const flutter = Math.sin(time * 3.1 + phase) * (2.6 + hover * 2 + pulse * 3);
          ctx.save();
          ctx.translate(22, y);
          ctx.scale(scale, scale);

          // Pole tie cord
          ctx.strokeStyle = '#dcd0ee';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(-4, 0);
          ctx.lineTo(4, 0);
          ctx.stroke();

          // Streamer Body
          ctx.beginPath();
          ctx.moveTo(4, -7);
          ctx.quadraticCurveTo(38, -12 + flutter, 74, -4 - flutter * 0.8);
          ctx.lineTo(86, -11 - flutter);
          ctx.lineTo(79, flutter * 0.2);
          ctx.lineTo(86, 11 + flutter * 0.6);
          ctx.lineTo(74, 4 - flutter * 0.6);
          ctx.quadraticCurveTo(38, 12 + flutter, 4, 7);
          ctx.closePath();

          ctx.fillStyle = primary;
          ctx.fill();
          ctx.strokeStyle = '#f5cfab';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Scale arcs
          ctx.strokeStyle = secondary;
          ctx.lineWidth = 1.1;
          for (let sx = 28; sx <= 62; sx += 11) {
            ctx.beginPath();
            ctx.arc(sx, flutter * 0.35, 5, -0.9, 0.9);
            ctx.stroke();
          }

          // Carp Eye
          ctx.fillStyle = '#0d1b24';
          ctx.beginPath();
          ctx.arc(13, -1.5, 2.4, 0, TAU);
          ctx.fill();
          ctx.fillStyle = '#f6f1fa';
          ctx.beginPath();
          ctx.arc(13.6, -2.1, 0.9, 0, TAU);
          ctx.fill();

          ctx.restore();
        };

        drawCarp(30, 1.0, '#f29b7e', '#f5cfab', 0);
        drawCarp(56, 0.86, '#489ba3', '#dcd0ee', 1.4);
        drawCarp(78, 0.72, '#dcd0ee', '#f29b7e', 2.7);

        ctx.restore();
      }}
    />
  );
};

/** Traditional Japanese Wagasa (和傘) Paper Parasol with radiating bamboo ribs */
export const WagasaMotif: React.FC<MotifProps> = ({
  className = '',
  size = 76,
  interactive = true,
}) => (
  <ProceduralCanvas
    width={size}
    height={size}
    className={className}
    interactive={interactive}
    draw={(ctx, w, h, { time, hover, pulse }) => {
      const s = Math.min(w, h) / 100;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);
      ctx.rotate(time * 0.28 + hover * 0.5 + pulse * 0.9);

      const colors = ['#f29b7e', '#6ec7cf', '#f5cfab', '#dcd0ee'];
      const panels = 12;
      const outerR = 44;

      for (let i = 0; i < panels; i += 1) {
        const a0 = (i * TAU) / panels;
        const a1 = ((i + 1) * TAU) / panels;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, outerR, a0, a1);
        ctx.closePath();
        ctx.globalAlpha = 0.88;
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.strokeStyle = '#0d1b24';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      // Inner white ring (Janome pattern)
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, TAU);
      ctx.strokeStyle = '#f6f1fa';
      ctx.lineWidth = 4;
      ctx.globalAlpha = 0.78;
      ctx.stroke();

      // Bamboo spokes + center hub
      ctx.strokeStyle = '#172e3d';
      ctx.lineWidth = 1.1;
      for (let i = 0; i < panels; i += 1) {
        const a = (i * TAU) / panels;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, TAU);
      ctx.fillStyle = '#0d1b24';
      ctx.fill();
      ctx.strokeStyle = '#f5cfab';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.restore();
    }}
  />
);

/** Mt. Fuji (富士山), Striped City Pop Sunset Sun & Seigaiha Waves Emblem */
export const FujiSunMotif: React.FC<MotifProps> = ({
  className = '',
  size = 132,
  interactive = true,
}) => {
  const height = Math.round(size * 0.75);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover, pulse }) => {
        ctx.save();
        ctx.scale(w / 140, h / 105);

        const glow = 1 + hover * 0.05 + pulse * 0.08;

        // Striped Sunset Disc behind Fuji
        ctx.save();
        ctx.translate(70, 54);
        ctx.scale(glow, glow);
        ctx.beginPath();
        ctx.arc(0, 0, 38, 0, TAU);
        ctx.clip();
        const sunGrad = ctx.createLinearGradient(0, -38, 0, 38);
        sunGrad.addColorStop(0, '#f5cfab');
        sunGrad.addColorStop(0.5, '#f29b7e');
        sunGrad.addColorStop(1, '#dcd0ee');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(-40, -40, 80, 80);

        ctx.globalCompositeOperation = 'destination-out';
        for (let i = 0; i < 4; i += 1) {
          ctx.fillRect(-42, 4 + i * 8, 84, 2 + i * 0.8);
        }
        ctx.restore();

        // Mt. Fuji Silhouette
        ctx.fillStyle = '#172e3d';
        ctx.strokeStyle = '#6ec7cf';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(14, 88);
        ctx.quadraticCurveTo(46, 68, 61, 34);
        ctx.lineTo(79, 34);
        ctx.quadraticCurveTo(94, 68, 126, 88);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Snow Cap
        ctx.fillStyle = '#f6f1fa';
        ctx.beginPath();
        ctx.moveTo(52, 51);
        ctx.lineTo(61, 34);
        ctx.lineTo(79, 34);
        ctx.lineTo(88, 51);
        ctx.lineTo(80, 46);
        ctx.lineTo(72, 53);
        ctx.lineTo(64, 46);
        ctx.closePath();
        ctx.fill();

        // Foreground Seigaiha Ocean Waves
        const waveShift = Math.sin(time * 1.4) * 2;
        ctx.strokeStyle = '#6ec7cf';
        ctx.lineWidth = 1.5;
        for (let wx = 26; wx <= 114; wx += 22) {
          ctx.beginPath();
          ctx.arc(wx + waveShift, 92, 11, Math.PI, 0);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(wx + waveShift, 92, 6, Math.PI, 0);
          ctx.stroke();
        }

        ctx.restore();
      }}
    />
  );
};

/** Procedural Seigaiha (青海波) Japanese Concentric Wave Trim */
export const SeigaihaWaveMotif: React.FC<MotifProps> = ({
  className = '',
  size = 180,
  interactive = true,
}) => {
  const height = Math.round(size * 0.22);
  return (
    <ProceduralCanvas
      width={size}
      height={height}
      className={className}
      interactive={interactive}
      draw={(ctx, w, h, { time, hover }) => {
        ctx.save();
        ctx.scale(w / 220, h / 48);
        const phase = time * 1.4;
        const colors = ['#6ec7cf', '#f29b7e', '#dcd0ee', '#f5cfab'];

        for (let col = 0; col < 7; col += 1) {
          const cx = 18 + col * 31;
          const cy = 44;
          const pulseR = Math.sin(phase - col * 0.5) * (1 + hover * 1.5);
          [18, 13, 8].forEach((r, ringIdx) => {
            ctx.beginPath();
            ctx.arc(cx, cy, r + pulseR * 0.4, Math.PI, 0);
            ctx.strokeStyle = colors[(col + ringIdx) % colors.length];
            ctx.globalAlpha = 0.65 - ringIdx * 0.14;
            ctx.lineWidth = 1.6;
            ctx.stroke();
          });
        }

        ctx.restore();
      }}
    />
  );
};
