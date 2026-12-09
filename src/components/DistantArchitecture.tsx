import React from 'react';
import { ProceduralCanvas } from './ProceduralCanvas';

function makeRoofGradient(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, '#fce18b');
  g.addColorStop(0.55, '#df9f2b');
  g.addColorStop(1, '#9e6210');
  return g;
}

function makeWallGradient(ctx: CanvasRenderingContext2D, x0: number, x1: number) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, '#6d1209');
  g.addColorStop(0.35, '#b42414');
  g.addColorStop(0.65, '#c42818');
  g.addColorStop(1, '#661008');
  return g;
}

function makeAmberGlow(ctx: CanvasRenderingContext2D, y0: number, y1: number, flicker: number) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, flicker > 0.5 ? '#ffe8a3' : '#ffd884');
  g.addColorStop(1, '#ffa233');
  return g;
}

/** 1. Procedural Lit Courtyard Hall */
const CourtyardHallCanvas: React.FC = () => (
  <ProceduralCanvas
    width={120}
    height={82}
    fluid
    className="distant-house-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 120, h / 82);
      const flicker = 0.5 + 0.5 * Math.sin(time * 2.4 + 0.4);

      // Ground shadow
      ctx.fillStyle = 'rgba(18, 6, 5, 0.72)';
      ctx.beginPath();
      ctx.ellipse(60, 79, 54, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Stepped terrace
      ctx.fillStyle = '#2a100d';
      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(10, 75);
      ctx.lineTo(110, 75);
      ctx.lineTo(113, 79);
      ctx.lineTo(7, 79);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#9f1e10';
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.65)';
      ctx.beginPath();
      ctx.moveTo(15, 70);
      ctx.lineTo(105, 70);
      ctx.lineTo(108, 75);
      ctx.lineTo(12, 75);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Crimson hall body + jade soffits
      ctx.fillStyle = makeWallGradient(ctx, 20, 100);
      ctx.fillRect(20, 40, 80, 30);
      ctx.strokeRect(20, 40, 80, 30);

      ctx.fillStyle = '#266e67';
      ctx.beginPath();
      ctx.moveTo(18, 40);
      ctx.lineTo(29, 40);
      ctx.lineTo(21, 47);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(102, 40);
      ctx.lineTo(91, 40);
      ctx.lineTo(99, 47);
      ctx.closePath();
      ctx.fill();

      // Glowing windows & arched doorway
      ctx.save();
      ctx.shadowColor = `rgba(255, 162, 51, ${0.55 + flicker * 0.3})`;
      ctx.shadowBlur = 7 + flicker * 3;
      ctx.fillStyle = makeAmberGlow(ctx, 48, 70, flicker);
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 0.9;
      ctx.fillRect(27, 48, 15, 13);
      ctx.strokeRect(27, 48, 15, 13);
      ctx.fillRect(78, 48, 15, 13);
      ctx.strokeRect(78, 48, 15, 13);

      ctx.beginPath();
      ctx.moveTo(52, 70);
      ctx.lineTo(52, 54);
      ctx.quadraticCurveTo(60, 45, 68, 54);
      ctx.lineTo(68, 70);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Window mullions & gold pillars
      ctx.strokeStyle = '#8c180e';
      ctx.lineWidth = 0.9;
      [34.5, 85.5].forEach((mx) => {
        ctx.beginPath();
        ctx.moveTo(mx, 48);
        ctx.lineTo(mx, 61);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.moveTo(27, 54.5);
      ctx.lineTo(42, 54.5);
      ctx.moveTo(78, 54.5);
      ctx.lineTo(93, 54.5);
      ctx.stroke();

      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 1.5;
      [22, 46, 74, 98].forEach((px) => {
        ctx.beginPath();
        ctx.moveTo(px, 40);
        ctx.lineTo(px, 70);
        ctx.stroke();
      });

      // Sweeping gold roof & ridge finials
      ctx.fillStyle = makeRoofGradient(ctx, 4, 17, 116, 40);
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1.1;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(4, 40);
      ctx.bezierCurveTo(20, 37, 31, 27, 37, 17);
      ctx.lineTo(83, 17);
      ctx.bezierCurveTo(89, 27, 100, 37, 116, 40);
      ctx.bezierCurveTo(98, 43, 22, 43, 4, 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fce18b';
      ctx.strokeStyle = '#9e6210';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(35, 17);
      ctx.lineTo(35, 11);
      ctx.quadraticCurveTo(38, 10, 39, 15);
      ctx.lineTo(81, 15);
      ctx.quadraticCurveTo(82, 10, 85, 11);
      ctx.lineTo(85, 17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tiny dangling eave lanterns
      const sway = Math.sin(time * 2.1) * 1.1;
      [11, 109].forEach((lx) => {
        ctx.strokeStyle = '#df9f2b';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(lx, 41);
        ctx.lineTo(lx + sway, 45);
        ctx.stroke();
        ctx.fillStyle = '#fce18b';
        ctx.beginPath();
        ctx.arc(lx + sway, 46, 1.4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    }}
  />
);

/** 2. Procedural Lit Octagonal Double-Eave Pavilion */
const OctagonalPavilionCanvas: React.FC = () => (
  <ProceduralCanvas
    width={90}
    height={112}
    fluid
    className="distant-house-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 90, h / 112);
      const flicker = 0.5 + 0.5 * Math.sin(time * 3.1 + 1.2);

      ctx.fillStyle = 'rgba(18, 6, 5, 0.72)';
      ctx.beginPath();
      ctx.ellipse(45, 109, 34, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2a100d';
      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(16, 104);
      ctx.lineTo(74, 104);
      ctx.lineTo(77, 108);
      ctx.lineTo(13, 108);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#9f1e10';
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.65)';
      ctx.beginPath();
      ctx.moveTo(21, 99);
      ctx.lineTo(69, 99);
      ctx.lineTo(72, 104);
      ctx.lineTo(18, 104);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#8d1910';
      ctx.fillRect(26, 61, 38, 38);

      ctx.save();
      ctx.shadowColor = `rgba(255, 184, 84, ${0.6 + flicker * 0.3})`;
      ctx.shadowBlur = 8 + flicker * 3;
      ctx.fillStyle = '#ffb854';
      ctx.beginPath();
      ctx.moveTo(36, 99);
      ctx.lineTo(36, 69);
      ctx.quadraticCurveTo(45, 62, 54, 69);
      ctx.lineTo(54, 99);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#b42414';
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.7)';
      ctx.lineWidth = 0.75;
      [26, 35, 55, 64].forEach((x) => {
        ctx.fillRect(x - 1.5, 61, 3, 38);
        ctx.strokeRect(x - 1.5, 61, 3, 38);
      });

      const roofGrad = makeRoofGradient(ctx, 6, 20, 84, 62);
      ctx.fillStyle = roofGrad;
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(6, 58);
      ctx.bezierCurveTo(22, 57, 34, 50, 45, 41);
      ctx.bezierCurveTo(56, 50, 68, 57, 84, 58);
      ctx.bezierCurveTo(66, 63, 24, 63, 6, 58);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#266e67';
      ctx.beginPath();
      ctx.moveTo(16, 59);
      ctx.lineTo(25, 63);
      ctx.lineTo(25, 60);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(74, 59);
      ctx.lineTo(65, 63);
      ctx.lineTo(65, 60);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#b42414';
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.7)';
      ctx.lineWidth = 0.85;
      ctx.fillRect(33, 42, 24, 8);
      ctx.strokeRect(33, 42, 24, 8);
      ctx.fillStyle = '#ffb854';
      ctx.fillRect(38, 44, 14, 4);

      ctx.fillStyle = roofGrad;
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(19, 41);
      ctx.bezierCurveTo(30, 38, 39, 28, 45, 19);
      ctx.bezierCurveTo(51, 28, 60, 38, 71, 41);
      ctx.bezierCurveTo(56, 44, 34, 44, 19, 41);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1.7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(45, 6);
      ctx.lineTo(45, 20);
      ctx.stroke();
      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(40, 11);
      ctx.lineTo(50, 11);
      ctx.stroke();
      ctx.fillStyle = '#fce18b';
      ctx.beginPath();
      ctx.arc(45, 15.5, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }}
  />
);

/** 3. Procedural Lit Two-Tier Teahouse */
const TeahouseCanvas: React.FC = () => (
  <ProceduralCanvas
    width={96}
    height={106}
    fluid
    className="distant-house-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 96, h / 106);
      const flicker = 0.5 + 0.5 * Math.sin(time * 2.2 + 2.3);

      ctx.fillStyle = 'rgba(18, 6, 5, 0.72)';
      ctx.beginPath();
      ctx.ellipse(48, 103, 38, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2a100d';
      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(15, 98);
      ctx.lineTo(81, 98);
      ctx.lineTo(84, 102);
      ctx.lineTo(12, 102);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#9f1e10';
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.65)';
      ctx.beginPath();
      ctx.moveTo(21, 93);
      ctx.lineTo(75, 93);
      ctx.lineTo(78, 98);
      ctx.lineTo(18, 98);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = makeWallGradient(ctx, 24, 72);
      ctx.fillRect(24, 60, 48, 33);
      ctx.strokeRect(24, 60, 48, 33);

      ctx.save();
      ctx.shadowColor = `rgba(255, 162, 51, ${0.55 + flicker * 0.3})`;
      ctx.shadowBlur = 7 + flicker * 3;
      ctx.fillStyle = makeAmberGlow(ctx, 64, 93, flicker);
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(35, 93);
      ctx.lineTo(35, 72);
      ctx.quadraticCurveTo(48, 64, 61, 72);
      ctx.lineTo(61, 93);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#266e67';
      ctx.beginPath();
      ctx.moveTo(20, 60);
      ctx.lineTo(28, 60);
      ctx.lineTo(24, 66);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(76, 60);
      ctx.lineTo(68, 60);
      ctx.lineTo(72, 66);
      ctx.closePath();
      ctx.fill();

      const roofGrad = makeRoofGradient(ctx, 11, 13, 85, 62);
      ctx.fillStyle = roofGrad;
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(11, 58);
      ctx.bezierCurveTo(25, 57, 36, 49, 48, 41);
      ctx.bezierCurveTo(60, 49, 71, 57, 85, 58);
      ctx.bezierCurveTo(68, 62, 28, 62, 11, 58);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Upper shoji tier
      ctx.fillStyle = makeWallGradient(ctx, 33, 63);
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.65)';
      ctx.lineWidth = 0.95;
      ctx.fillRect(33, 29, 30, 19);
      ctx.strokeRect(33, 29, 30, 19);

      ctx.fillStyle = makeAmberGlow(ctx, 32, 42, flicker);
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 0.75;
      ctx.fillRect(37, 32, 22, 10);
      ctx.strokeRect(37, 32, 22, 10);

      ctx.strokeStyle = '#8c180e';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(48, 32);
      ctx.lineTo(48, 42);
      ctx.stroke();

      ctx.strokeStyle = '#f8d26a';
      ctx.lineWidth = 1.1;
      ctx.strokeRect(30, 42, 36, 5);
      ctx.strokeStyle = '#df9f2b';
      [36, 42, 48, 54, 60].forEach((rx) => {
        ctx.beginPath();
        ctx.moveTo(rx, 42);
        ctx.lineTo(rx, 47);
        ctx.stroke();
      });

      ctx.fillStyle = roofGrad;
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(20, 28);
      ctx.bezierCurveTo(31, 26, 41, 19, 48, 13);
      ctx.bezierCurveTo(55, 19, 65, 26, 76, 28);
      ctx.bezierCurveTo(61, 31, 35, 31, 20, 28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(48, 3);
      ctx.lineTo(48, 14);
      ctx.stroke();
      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(44, 7);
      ctx.lineTo(52, 7);
      ctx.stroke();

      ctx.restore();
    }}
  />
);

/** 4. Procedural Lit Three-Tier Inn Tower */
const InnTowerCanvas: React.FC = () => (
  <ProceduralCanvas
    width={104}
    height={114}
    fluid
    className="distant-house-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 104, h / 114);
      const flicker = 0.5 + 0.5 * Math.sin(time * 2.9 + 3.5);

      ctx.fillStyle = 'rgba(18, 6, 5, 0.72)';
      ctx.beginPath();
      ctx.ellipse(52, 111, 42, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2a100d';
      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(14, 106);
      ctx.lineTo(90, 106);
      ctx.lineTo(93, 110);
      ctx.lineTo(11, 110);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#9f1e10';
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.65)';
      ctx.beginPath();
      ctx.moveTo(19, 100);
      ctx.lineTo(85, 100);
      ctx.lineTo(88, 106);
      ctx.lineTo(16, 106);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Three wall tiers
      const wallGrad = makeWallGradient(ctx, 24, 80);
      ctx.fillStyle = wallGrad;
      ctx.fillRect(24, 73, 56, 27);
      ctx.strokeRect(24, 73, 56, 27);
      ctx.fillRect(30, 51, 44, 20);
      ctx.strokeRect(30, 51, 44, 20);
      ctx.fillRect(36, 31, 32, 17);
      ctx.strokeRect(36, 31, 32, 17);

      // Glowing windows & door
      ctx.save();
      ctx.shadowColor = `rgba(255, 178, 74, ${0.6 + flicker * 0.3})`;
      ctx.shadowBlur = 7 + flicker * 3;
      ctx.fillStyle = makeAmberGlow(ctx, 35, 100, flicker);
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(39, 100);
      ctx.lineTo(39, 80);
      ctx.quadraticCurveTo(52, 74, 65, 80);
      ctx.lineTo(65, 100);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hanging inn lantern signboard swaying subtly
      const signSway = Math.sin(time * 2.4) * 0.9;
      ctx.fillStyle = '#ffb24a';
      ctx.beginPath();
      ctx.roundRect(19 + signSway, 77, 4.5, 7.5, 1);
      ctx.fill();
      ctx.stroke();

      [35, 44, 54, 63].forEach((wx) => {
        ctx.beginPath();
        ctx.roundRect(wx, 56, 5, 9, 2.5);
        ctx.fill();
      });
      [41, 49.5, 58].forEach((wx) => {
        ctx.beginPath();
        ctx.roundRect(wx, 35, 5, 9, 2.5);
        ctx.fill();
      });
      ctx.restore();

      // Three cascading gold roofs
      const roofGrad = makeRoofGradient(ctx, 12, 17, 92, 76);
      ctx.fillStyle = roofGrad;
      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1;
      const roofs: Array<[number, number, number, number]> = [
        [12, 73, 52, 59],
        [18, 51, 52, 38],
        [24, 31, 52, 17],
      ];
      roofs.forEach(([leftX, baseY, cx, peakY]) => {
        const rightX = cx * 2 - leftX;
        const innerL = leftX + (cx - leftX) * 0.38;
        const innerR = cx * 2 - innerL;
        ctx.beginPath();
        ctx.moveTo(leftX, baseY);
        ctx.bezierCurveTo(innerL, baseY - 1, cx - 12, peakY + 6, cx, peakY);
        ctx.bezierCurveTo(cx + 12, peakY + 6, innerR, baseY - 1, rightX, baseY);
        ctx.bezierCurveTo(rightX - 18, baseY + 3, leftX + 18, baseY + 3, leftX, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      ctx.strokeStyle = '#fce18b';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(52, 6);
      ctx.lineTo(52, 18);
      ctx.stroke();
      ctx.fillStyle = '#fce18b';
      ctx.beginPath();
      ctx.moveTo(48, 14);
      ctx.lineTo(56, 14);
      ctx.lineTo(52, 10);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }}
  />
);

/** Mid-distance procedural architecture flanking the Moon Bridge */
export const DistantArchitecture: React.FC = () => (
  <div className="plane-distant-village" aria-hidden="true">
    <div className="distant-house distant-pavilion">
      <OctagonalPavilionCanvas />
    </div>
    <div className="distant-house distant-courtyard">
      <CourtyardHallCanvas />
    </div>
    <div className="distant-house distant-teahouse">
      <TeahouseCanvas />
    </div>
    <div className="distant-house distant-inn">
      <InnTowerCanvas />
    </div>
  </div>
);
