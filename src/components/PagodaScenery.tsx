import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CourtyardTravelers,
  type ActiveTraveler,
  type TravelerKind,
} from './CourtyardTravelers';
import { DistantArchitecture } from './DistantArchitecture';
import { ProceduralCanvas } from './ProceduralCanvas';
import './PagodaScenery.css';

interface PagodaTowerProps {
  side: 'left' | 'right';
  isDoorLit?: boolean;
  onActivate?: () => void;
}

const CASTLE_TIERS = [
  { topY: 88, bodyH: 48, bodyW: 78, roofW: 118, karahafu: false },
  { topY: 162, bodyH: 58, bodyW: 116, roofW: 164, karahafu: true },
  { topY: 248, bodyH: 68, bodyW: 158, roofW: 212, karahafu: false },
] as const;

/** Left: Glowing City Pop Tokyo Tower (東京タワー). Right: Japanese Tenshukaku Castle Keep (天守閣). */
const PagodaTower: React.FC<PagodaTowerProps> = ({
  side,
  isDoorLit = false,
  onActivate,
}) => {
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!onActivate) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onActivate();
    }
  };

  return (
    <div
      className={`pagoda-canvas-btn pagoda-${side}${isDoorLit ? ' is-door-lit' : ''}`}
      role={onActivate ? 'button' : undefined}
      tabIndex={onActivate ? 0 : undefined}
      aria-label={
        onActivate
          ? `${side === 'left' ? 'Tokyo Tower' : 'Tenshukaku Castle'}, press to send a traveler across the bridge`
          : undefined
      }
      title={
        onActivate
          ? `Click to summon a traveler toward the ${side === 'left' ? 'castle keep' : 'Tokyo Tower'}`
          : undefined
      }
      onMouseDown={(e) => {
        if (onActivate) e.preventDefault();
      }}
      onClick={(e) => {
        if (!onActivate) return;
        e.stopPropagation();
        if (e.detail !== 0) {
          e.currentTarget.blur();
        }
        onActivate();
      }}
      onKeyDown={handleKeyDown}
    >
      <ProceduralCanvas
        width={260}
        height={445}
        fluid
        className="pagoda-canvas"
        draw={(ctx, w, h, { time }) => {
          ctx.save();
          ctx.scale(w / 260, h / 445);
          const pulse = 0.78 + 0.22 * Math.sin(time * 2.2 + (side === 'right' ? 1.5 : 0));

          if (side === 'left') {
            // === TOKYO TOWER (東京タワー) ===
            const cx = 130;
            const trussGrad = ctx.createLinearGradient(0, 50, 0, 405);
            trussGrad.addColorStop(0, '#f5cfab');
            trussGrad.addColorStop(0.55, '#f29b7e');
            trussGrad.addColorStop(1, '#d97358');

            // Subtle twilight ground pedestal
            ctx.fillStyle = 'rgba(13, 27, 36, 0.96)';
            ctx.strokeStyle = 'rgba(110, 199, 207, 0.52)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(22, 418);
            ctx.lineTo(30, 386);
            ctx.lineTo(230, 386);
            ctx.lineTo(238, 418);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Iconic 4 Sweeping Eiffel-Tapered Outer Chords
            const evalHalfW = (y: number) => {
              const u = Math.max(0, Math.min(1, (y - 115) / (386 - 115)));
              return 11 + Math.pow(u, 1.55) * 79;
            };

            // Horizontal and X-brace Steel Lattice Bays (y = 134 to 382)
            const levels = [136, 166, 196, 224, 258, 290, 322, 354, 386];
            ctx.strokeStyle = trussGrad;
            ctx.lineCap = 'round';
            for (let i = 0; i < levels.length - 1; i += 1) {
              const y0 = levels[i];
              const y1 = levels[i + 1];
              const hw0 = evalHalfW(y0);
              const hw1 = evalHalfW(y1);

              // Horizontal Girder
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(cx - hw0, y0);
              ctx.lineTo(cx + hw0, y0);
              ctx.stroke();

              // Criss-Cross X-Bracing
              ctx.lineWidth = 1.15;
              ctx.globalAlpha = 0.78;
              ctx.beginPath();
              ctx.moveTo(cx - hw0, y0);
              ctx.lineTo(cx + hw1, y1);
              ctx.moveTo(cx + hw0, y0);
              ctx.lineTo(cx - hw1, y1);
              // Inner spine struts on wide lower bays
              if (i >= 4) {
                ctx.moveTo(cx - hw0 * 0.45, y0);
                ctx.lineTo(cx, y1);
                ctx.moveTo(cx + hw0 * 0.45, y0);
                ctx.lineTo(cx, y1);
              }
              ctx.stroke();
              ctx.globalAlpha = 1;
            }

            // Outer Left & Right Structural Chords (Sunset Peach)
            ctx.strokeStyle = trussGrad;
            ctx.lineWidth = 3.2;
            [-1, 1].forEach((dir) => {
              ctx.beginPath();
              for (let y = 115; y <= 386; y += 12) {
                const px = cx + dir * evalHalfW(y);
                if (y === 115) ctx.moveTo(px, y);
                else ctx.lineTo(px, y);
              }
              ctx.lineTo(cx + dir * evalHalfW(386), 386);
              ctx.stroke();
            });

            // Glowing White-Apricot Illumination Bands along Truss (Classic Tokyo Tower Pattern)
            ctx.strokeStyle = `rgba(246, 241, 250, ${(0.5 + pulse * 0.35).toFixed(2)})`;
            ctx.lineWidth = 2.2;
            [176, 286, 336].forEach((bandY) => {
              const bhw = evalHalfW(bandY);
              ctx.beginPath();
              ctx.moveTo(cx - bhw, bandY);
              ctx.lineTo(cx + bhw, bandY);
              ctx.stroke();
            });

            // Base Leg Archway Span
            ctx.fillStyle = '#0d1b24';
            ctx.beginPath();
            ctx.moveTo(cx - 56, 386);
            ctx.quadraticCurveTo(cx, 338, cx + 56, 386);
            ctx.closePath();
            ctx.fill();

            // FootTown Ground Pavilion & Illuminated Entrance
            ctx.fillStyle = '#172e3d';
            ctx.strokeStyle = '#6ec7cf';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(68, 360, 124, 30, 3);
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.shadowColor = isDoorLit ? 'rgba(245, 207, 171, 0.95)' : `rgba(110, 199, 207, ${0.72 * pulse})`;
            ctx.shadowBlur = isDoorLit ? 14 : 8;
            ctx.fillStyle = isDoorLit ? '#f5cfab' : '#f29b7e';
            ctx.beginPath();
            ctx.roundRect(cx - 14, 368, 28, 22, 3);
            ctx.fill();
            ctx.restore();

            // Main Observation Deck (150m, Two-Tiered)
            ctx.fillStyle = '#172e3d';
            ctx.strokeStyle = '#f5cfab';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(cx - 46, 232, 92, 22, 4);
            ctx.fill();
            ctx.stroke();

            // Glowing Cyan/Apricot Panoramic Windows on Main Deck
            ctx.save();
            ctx.shadowColor = `rgba(110, 199, 207, ${0.75 * pulse})`;
            ctx.shadowBlur = 10;
            ctx.fillStyle = '#6ec7cf';
            for (let wx = cx - 39; wx <= cx + 31; wx += 14) {
              ctx.fillRect(wx, 237, 9, 5.5);
              ctx.fillStyle = '#f5cfab';
              ctx.fillRect(wx, 245, 9, 4.5);
              ctx.fillStyle = '#6ec7cf';
            }
            ctx.restore();

            // Top Observatory Deck (250m)
            ctx.fillStyle = '#172e3d';
            ctx.strokeStyle = '#dcd0ee';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(cx - 24, 114, 48, 15, 3);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#f29b7e';
            ctx.fillRect(cx - 17, 118.5, 34, 6);

            // Tall Broadcasting Antenna Spire & Aviation Beacon
            ctx.strokeStyle = '#f5cfab';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(cx, 114);
            ctx.lineTo(cx, 62);
            ctx.stroke();
            ctx.strokeStyle = '#dcd0ee';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(cx, 62);
            ctx.lineTo(cx, 18);
            ctx.stroke();
            ctx.strokeStyle = '#6ec7cf';
            ctx.lineWidth = 1.3;
            [56, 78, 96].forEach((cy, idx) => {
              const arm = 6 + idx * 3;
              ctx.beginPath();
              ctx.moveTo(cx - arm, cy);
              ctx.lineTo(cx + arm, cy);
              ctx.stroke();
            });

            const beaconGlow = 0.45 + 0.55 * Math.sin(time * 3.6);
            ctx.fillStyle = `rgba(242, 155, 126, ${beaconGlow.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(cx, 16, 3.6, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // === JAPANESE CASTLE KEEP (TENSHUKAKU 天守閣) ===
            const cx = 130;

            // Battered Curved Ishigaki Stone Fortress Base
            const stoneGrad = ctx.createLinearGradient(0, 318, 0, 418);
            stoneGrad.addColorStop(0, '#254857');
            stoneGrad.addColorStop(0.55, '#193545');
            stoneGrad.addColorStop(1, '#0d1b24');
            ctx.fillStyle = stoneGrad;
            ctx.strokeStyle = 'rgba(110, 199, 207, 0.58)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(22, 418);
            ctx.quadraticCurveTo(40, 368, 46, 320);
            ctx.lineTo(214, 320);
            ctx.quadraticCurveTo(220, 368, 238, 418);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Subtle Ashlar Masonry Courses on Ishigaki
            ctx.strokeStyle = 'rgba(220, 208, 238, 0.16)';
            ctx.lineWidth = 1;
            [344, 368, 392].forEach((sy, rowIdx) => {
              const margin = 42 - rowIdx * 6;
              ctx.beginPath();
              ctx.moveTo(margin, sy);
              ctx.lineTo(260 - margin, sy);
              ctx.stroke();
            });

            // Illuminated Castle Otemon Wooden Gatehouse
            ctx.save();
            ctx.shadowColor = isDoorLit ? 'rgba(245, 207, 171, 0.95)' : `rgba(242, 155, 126, ${0.65 * pulse})`;
            ctx.shadowBlur = isDoorLit ? 14 : 8;
            ctx.fillStyle = isDoorLit ? '#f5cfab' : '#f29b7e';
            ctx.strokeStyle = '#f5cfab';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.roundRect(cx - 19, 364, 38, 54, [4, 4, 0, 0]);
            ctx.fill();
            ctx.stroke();
            ctx.restore();

            // Stepped Japanese Plaster Walls & Broad Horizontal Kawara Tiled Roofs
            const roofGrad = ctx.createLinearGradient(0, 70, 0, 320);
            roofGrad.addColorStop(0, '#dcd0ee');
            roofGrad.addColorStop(0.5, '#489ba3');
            roofGrad.addColorStop(1, '#193545');

            const plasterGrad = ctx.createLinearGradient(60, 0, 200, 0);
            plasterGrad.addColorStop(0, '#b8b0cf');
            plasterGrad.addColorStop(0.35, '#f6f1fa');
            plasterGrad.addColorStop(0.7, '#dcd0ee');
            plasterGrad.addColorStop(1, '#9b96b8');

            CASTLE_TIERS.slice()
              .reverse()
              .forEach((tier, revIdx) => {
                const bodyLeft = cx - tier.bodyW / 2;
                const roofHalf = tier.roofW / 2;
                const roofPeakY = tier.topY - 22;

                // Crisp Shikkui Plaster Story Wall
                ctx.fillStyle = plasterGrad;
                ctx.strokeStyle = '#172e3d';
                ctx.lineWidth = 1.4;
                ctx.fillRect(bodyLeft, tier.topY, tier.bodyW, tier.bodyH);
                ctx.strokeRect(bodyLeft, tier.topY, tier.bodyW, tier.bodyH);

                // Dark Timber Lattice & Glowing Shoji Windows
                const winCount = revIdx === 0 ? 4 : revIdx === 1 ? 3 : 2;
                const winW = 14;
                const gap = (tier.bodyW - winCount * winW) / (winCount + 1);
                ctx.save();
                ctx.shadowColor = `rgba(245, 207, 171, ${0.65 * pulse})`;
                ctx.shadowBlur = 7;
                for (let k = 0; k < winCount; k += 1) {
                  const wx = bodyLeft + gap + k * (winW + gap);
                  ctx.fillStyle = revIdx % 2 === 0 ? '#f29b7e' : '#f5cfab';
                  ctx.fillRect(wx, tier.topY + 14, winW, 18);
                  ctx.strokeStyle = '#172e3d';
                  ctx.lineWidth = 1;
                  ctx.strokeRect(wx, tier.topY + 14, winW, 18);
                }
                ctx.restore();

                // Broad Slightly-Swept Flat Japanese Kawara Tiled Roof (Wide Eaves)
                ctx.fillStyle = roofGrad;
                ctx.strokeStyle = '#f5cfab';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(cx - roofHalf, tier.topY + 6);
                ctx.quadraticCurveTo(cx - roofHalf * 0.55, roofPeakY + 14, cx - tier.bodyW * 0.34, roofPeakY);
                ctx.lineTo(cx + tier.bodyW * 0.34, roofPeakY);
                ctx.quadraticCurveTo(cx + roofHalf * 0.55, roofPeakY + 14, cx + roofHalf, tier.topY + 6);
                ctx.quadraticCurveTo(cx, tier.topY + 10, cx - roofHalf, tier.topY + 6);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // Decorative White-Gold Chidori-Hafu / Karahafu Gable Dormer on Middle Tier
                if (tier.karahafu) {
                  ctx.fillStyle = '#f6f1fa';
                  ctx.strokeStyle = '#f29b7e';
                  ctx.lineWidth = 1.6;
                  ctx.beginPath();
                  ctx.moveTo(cx - 28, tier.topY + 4);
                  ctx.quadraticCurveTo(cx, tier.topY - 22, cx + 28, tier.topY + 4);
                  ctx.closePath();
                  ctx.fill();
                  ctx.stroke();
                  ctx.fillStyle = '#489ba3';
                  ctx.beginPath();
                  ctx.arc(cx, tier.topY - 5, 4.5, 0, Math.PI * 2);
                  ctx.fill();
                }
              });

            // Twin Golden Shachihoko Roof Finials at Top Keep Ridge (y ~ 56)
            const ridgeY = 66;
            ctx.strokeStyle = '#f5cfab';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(cx - 28, ridgeY);
            ctx.lineTo(cx + 28, ridgeY);
            ctx.stroke();

            [-26, 26].forEach((dx, idx) => {
              const dir = idx === 0 ? -1 : 1;
              ctx.fillStyle = '#f5cfab';
              ctx.strokeStyle = '#f29b7e';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(cx + dx, ridgeY);
              ctx.quadraticCurveTo(cx + dx + dir * 3, ridgeY - 12, cx + dx - dir * 2, ridgeY - 17);
              ctx.quadraticCurveTo(cx + dx - dir * 5, ridgeY - 10, cx + dx - dir * 2, ridgeY);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            });

            // Small Stone Ishi-doro Lantern beside Castle Terrace
            ctx.fillStyle = '#254857';
            ctx.strokeStyle = '#6ec7cf';
            ctx.lineWidth = 1.1;
            ctx.fillRect(30, 396, 10, 22);
            ctx.fillStyle = '#f5cfab';
            ctx.fillRect(31.5, 386, 7, 8);
            ctx.fillStyle = '#489ba3';
            ctx.beginPath();
            ctx.moveTo(26, 387);
            ctx.lineTo(35, 380);
            ctx.lineTo(44, 387);
            ctx.closePath();
            ctx.fill();
          }

          ctx.restore();
        }}
      />
    </div>
  );
};

interface BlossomSpec {
  x: number;
  y: number;
  s: number;
}

const BRANCH_BLOSSOMS: BlossomSpec[] = [
  { x: 45, y: 20, s: 1.0 },
  { x: 96, y: 40, s: 0.88 },
  { x: 148, y: 23, s: 0.78 },
  { x: 194, y: 17, s: 0.85 },
  { x: 222, y: 31, s: 0.72 },
  { x: 138, y: 92, s: 0.94 },
  { x: 136, y: 136, s: 0.75 },
  { x: 112, y: 165, s: 0.68 },
  { x: 185, y: 76, s: 1.05 },
  { x: 238, y: 114, s: 0.96 },
  { x: 274, y: 84, s: 0.78 },
  { x: 294, y: 140, s: 0.86 },
  { x: 320, y: 74, s: 0.7 },
];

const BRANCH_LEAVES = [
  { x: 66, y: 49, rot: 26, s: 1 },
  { x: 114, y: 27, rot: -32, s: 0.85 },
  { x: 169, y: 20, rot: -14, s: 0.78 },
  { x: 143, y: 114, rot: 68, s: 0.9 },
  { x: 170, y: 87, rot: 28, s: 1.05 },
  { x: 214, y: 103, rot: -26, s: 0.92 },
  { x: 256, y: 129, rot: 22, s: 0.95 },
  { x: 284, y: 74, rot: -18, s: 0.8 },
];

const PETAL_COLORS = ['#F29B7E', '#DCD0EE', '#F5CFAB', '#FCE8F3'] as const;

interface PhysicsPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  tumblePhase: number;
  color: string;
  life: number;
  maxLife: number;
}

const BlossomBranch: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const shedSetRef = useRef<Set<number>>(new Set());
  const regrowAtRef = useRef<Map<number, number>>(new Map());
  const physicsPetalsRef = useRef<PhysicsPetal[]>([]);
  const rustleEnergyRef = useRef(0);
  const lastFrameTimeRef = useRef<number | null>(null);

  const spawnPhysicsPetals = (origins: Array<{ x: number; y: number }>, perOrigin: number) => {
    const now = performance.now() * 0.001;
    const created: PhysicsPetal[] = [];
    for (const origin of origins) {
      for (let i = 0; i < perOrigin; i += 1) {
        created.push({
          x: origin.x + (Math.random() - 0.5) * 14,
          y: origin.y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.35) * 44,
          vy: 42 + Math.random() * 48,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() > 0.5 ? 1 : -1) * (2.2 + Math.random() * 2.8),
          tumblePhase: Math.random() * Math.PI * 2,
          color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
          life: now,
          maxLife: 1.5 + Math.random() * 0.75,
        });
      }
    }
    physicsPetalsRef.current = [...physicsPetalsRef.current.slice(-32), ...created];
  };

  const handleCanvasClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const rawX = ((event.clientX - rect.left) / rect.width) * 340;
    const vx = side === 'right' ? 340 - rawX : rawX;
    const vy = ((event.clientY - rect.top) / rect.height) * 210;

    // Check closest blossom first
    let nearestIdx = -1;
    let nearestDist = 24;
    BRANCH_BLOSSOMS.forEach((b, idx) => {
      const d = Math.hypot(vx - b.x, vy - b.y);
      if (d < nearestDist) {
        nearestDist = d;
        nearestIdx = idx;
      }
    });

    const nowSec = performance.now() * 0.001;
    if (nearestIdx !== -1) {
      if (shedSetRef.current.has(nearestIdx)) {
        shedSetRef.current.delete(nearestIdx);
        regrowAtRef.current.delete(nearestIdx);
      } else {
        shedSetRef.current.add(nearestIdx);
        regrowAtRef.current.set(nearestIdx, nowSec + 1.5);
        spawnPhysicsPetals([BRANCH_BLOSSOMS[nearestIdx]], 5);
      }
      return;
    }

    // Otherwise rustle branch & scatter petals
    rustleEnergyRef.current = 1;
    const available = BRANCH_BLOSSOMS.map((_, i) => i).filter((i) => !shedSetRef.current.has(i));
    const targets = (available.length > 0 ? available : BRANCH_BLOSSOMS.map((_, i) => i))
      .sort(() => Math.random() - 0.5)
      .slice(0, 4);

    targets.forEach((i) => {
      shedSetRef.current.add(i);
      regrowAtRef.current.set(i, nowSec + 1.35);
    });
    spawnPhysicsPetals(
      targets.map((i) => BRANCH_BLOSSOMS[i]),
      4
    );
  };

  return (
    <div
      className={`blossom-canvas-wrap blossom-${side}`}
      onClick={handleCanvasClick}
      title="Click blossoms or branch to scatter petals"
      aria-hidden="true"
    >
      <ProceduralCanvas
        width={340}
        height={210}
        fluid
        className="blossom-canvas"
        interactive
        draw={(ctx, w, h, { time }) => {
          const nowSec = performance.now() * 0.001;
          const prevT = lastFrameTimeRef.current ?? nowSec;
          const dt = Math.min(Math.max(nowSec - prevT, 0.004), 0.05);
          lastFrameTimeRef.current = nowSec;

          // Regrow shed buds smoothly
          regrowAtRef.current.forEach((regrowTime, idx) => {
            if (nowSec >= regrowTime) {
              shedSetRef.current.delete(idx);
              regrowAtRef.current.delete(idx);
            }
          });

          if (rustleEnergyRef.current > 0) {
            rustleEnergyRef.current = Math.max(0, rustleEnergyRef.current - dt * 2.1);
          }

          const swayAngle =
            Math.sin(time * 1.15 + (side === 'right' ? 1.4 : 0)) * 0.012 +
            Math.sin(rustleEnergyRef.current * Math.PI * 3.5) * rustleEnergyRef.current * 0.045;

          ctx.save();
          ctx.scale(w / 340, h / 210);

          // Rotate branch gently from root
          ctx.save();
          ctx.translate(0, 28);
          ctx.rotate(swayAngle);
          ctx.translate(0, -28);

          // Sakura bark bough & twigs
          ctx.fillStyle = '#252542';
          ctx.strokeStyle = 'rgba(220, 208, 238, 0.48)';
          ctx.lineWidth = 1.1;
          ctx.lineJoin = 'round';

          ctx.beginPath();
          ctx.moveTo(-14, 21);
          ctx.bezierCurveTo(64, 43, 128, 62, 206, 103);
          ctx.bezierCurveTo(242, 122, 282, 133, 315, 139);
          ctx.bezierCurveTo(282, 137, 241, 128, 203, 110);
          ctx.bezierCurveTo(126, 71, 62, 54, -14, 32);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = 'rgba(110, 199, 207, 0.35)';
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-10, 26);
          ctx.bezierCurveTo(64, 48, 128, 66, 204, 106);
          ctx.bezierCurveTo(240, 124, 280, 134, 310, 139);
          ctx.stroke();

          const drawTwig = (coords: [number, number, number, number, number, number, number, number, number, number, number, number]) => {
            ctx.fillStyle = '#4f251e';
            ctx.strokeStyle = 'rgba(248, 210, 106, 0.45)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(coords[0], coords[1]);
            ctx.bezierCurveTo(coords[2], coords[3], coords[4], coords[5], coords[6], coords[7]);
            ctx.bezierCurveTo(coords[8], coords[9], coords[10], coords[11], coords[0] + 5, coords[1] + 4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          };
          drawTwig([86, 52, 126, 22, 173, 14, 215, 27, 174, 20, 129, 29]);
          drawTwig([139, 77, 151, 121, 137, 155, 113, 181, 139, 156, 157, 122]);
          drawTwig([230, 116, 253, 86, 283, 72, 317, 73, 284, 77, 256, 91]);

          // Leaves
          BRANCH_LEAVES.forEach((leaf, idx) => {
            const leafSway = Math.sin(time * 2.2 + idx * 0.9) * 0.04;
            ctx.save();
            ctx.translate(leaf.x, leaf.y);
            ctx.rotate((leaf.rot * Math.PI) / 180 + leafSway);
            ctx.scale(leaf.s, leaf.s);

            ctx.fillStyle = '#489ba3';
            ctx.strokeStyle = '#234d56';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(8, -10, 22, -9, 28, 0);
            ctx.bezierCurveTo(22, 9, 8, 10, 0, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = '#6ec7cf';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(2, 0);
            ctx.quadraticCurveTo(14, -1, 24, 0);
            ctx.stroke();
            ctx.restore();
          });

          // Sakura Blossoms
          BRANCH_BLOSSOMS.forEach((b, idx) => {
            const isShed = shedSetRef.current.has(idx);
            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.scale(b.s, b.s);

            if (isShed) {
              ctx.fillStyle = '#f29b7e';
              ctx.beginPath();
              ctx.arc(0, 0, 3.4, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#f5cfab';
              ctx.beginPath();
              ctx.arc(0, 0, 1.6, 0, Math.PI * 2);
              ctx.fill();
            } else {
              const petalSpin = Math.sin(time * 1.4 + idx) * 0.06;
              ctx.rotate(petalSpin);
              for (let p = 0; p < 5; p += 1) {
                const a = (p * Math.PI * 2) / 5 - Math.PI / 2;
                ctx.fillStyle = p % 2 === 0 ? '#f29b7e' : '#dcd0ee';
                ctx.strokeStyle = '#232544';
                ctx.lineWidth = 0.75;
                ctx.beginPath();
                ctx.arc(Math.cos(a) * 7, Math.sin(a) * 7, 5.8, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
              }
              ctx.fillStyle = '#f5cfab';
              ctx.strokeStyle = '#232544';
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();
          });

          ctx.restore();

          // Real-time 2D physics petals
          const activePetals: PhysicsPetal[] = [];
          for (const petal of physicsPetalsRef.current) {
            const age = nowSec - petal.life;
            if (age >= petal.maxLife) continue;
            activePetals.push(petal);

            const progress = age / petal.maxLife;
            petal.x += (petal.vx + Math.sin(time * 4 + petal.tumblePhase) * 16) * dt;
            petal.y += petal.vy * dt;
            petal.vy += 32 * dt;
            petal.rot += petal.vrot * dt;

            ctx.save();
            ctx.globalAlpha = Math.max(0, 1 - Math.pow(progress, 2.2));
            ctx.translate(petal.x, petal.y);
            ctx.rotate(petal.rot);
            ctx.scale(1, 0.55 + 0.45 * Math.cos(time * 6 + petal.tumblePhase));
            ctx.fillStyle = petal.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, 5.2, 3.6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          physicsPetalsRef.current = activePetals;

          ctx.restore();
        }}
      />
    </div>
  );
};

/** Procedural Sacred Japanese Shinkyo Lacquer Bridge (神橋) with Giboshi Post Finials & Stone Lanterns */
const MoonBridgeAndClouds: React.FC = () => (
  <ProceduralCanvas
    width={900}
    height={185}
    fluid
    className="moon-bridge-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 900, h / 185);

      const startX = 185;
      const endX = 715;
      const span = endX - startX;
      const deckYAt = (x: number) => {
        const u = Math.max(0, Math.min(1, (x - startX) / span));
        return 154 - 52 * Math.sin(u * Math.PI);
      };

      // Twin Carved Stone Ishi-doro Shrine Lanterns Flanking Bridge Approaches
      [152, 748].forEach((lx, idx) => {
        const glow = 0.72 + 0.25 * Math.sin(time * 2.4 + idx * 1.4);
        ctx.fillStyle = '#172e3d';
        ctx.strokeStyle = 'rgba(110, 199, 207, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.fillRect(lx - 7, 166, 14, 14);
        ctx.strokeRect(lx - 7, 166, 14, 14);
        ctx.fillRect(lx - 4, 146, 8, 20);
        ctx.strokeRect(lx - 4, 146, 8, 20);

        ctx.save();
        ctx.shadowColor = `rgba(245, 207, 171, ${glow})`;
        ctx.shadowBlur = 9;
        ctx.fillStyle = '#f5cfab';
        ctx.fillRect(lx - 6, 134, 12, 12);
        ctx.restore();

        // Curved Stone Kasa Roof Cap
        ctx.fillStyle = '#254857';
        ctx.strokeStyle = '#dcd0ee';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(lx - 13, 135);
        ctx.quadraticCurveTo(lx, 123, lx + 13, 135);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(lx, 124, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = '#f29b7e';
        ctx.fill();
      });

      // Shimmering Bay Water Horizon Under Span (Clean Hiroshi Nagai Reflections)
      const shimmer = Math.sin(time * 1.6) * 6;
      const waterY = [168, 174, 180];
      waterY.forEach((wy, idx) => {
        ctx.strokeStyle =
          idx === 0
            ? 'rgba(110, 199, 207, 0.42)'
            : idx === 1
              ? 'rgba(242, 155, 126, 0.36)'
              : 'rgba(220, 208, 238, 0.3)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(210 + idx * 35 + shimmer * (idx % 2 === 0 ? 1 : -1), wy);
        ctx.lineTo(690 - idx * 35 + shimmer * (idx % 2 === 0 ? 1 : -1), wy);
        ctx.stroke();
      });

      // Twin Heavy Timber Pier Supports Anchored in Bay Water
      [272, 628].forEach((px) => {
        const py = deckYAt(px);
        ctx.fillStyle = '#172e3d';
        ctx.strokeStyle = '#6ec7cf';
        ctx.lineWidth = 1.4;
        ctx.fillRect(px - 7, py + 12, 14, 178 - (py + 12));
        ctx.strokeRect(px - 7, py + 12, 14, 178 - (py + 12));
      });

      // Graceful Semicircular Lacquer Bridge Span & Deep Teal Under-Arch
      ctx.beginPath();
      for (let x = startX; x <= endX; x += 10) {
        const y = deckYAt(x);
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(endX, deckYAt(endX) + 17);
      for (let x = endX; x >= startX; x -= 10) {
        ctx.lineTo(x, deckYAt(x) + 17);
      }
      ctx.closePath();

      const spanGrad = ctx.createLinearGradient(0, 95, 0, 170);
      spanGrad.addColorStop(0, '#f29b7e');
      spanGrad.addColorStop(0.6, '#d97358');
      spanGrad.addColorStop(1, '#193545');
      ctx.fillStyle = spanGrad;
      ctx.fill();
      ctx.strokeStyle = '#f5cfab';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Vertical Railing Posts & Authentic Japanese Bronze Giboshi Onion Finials (擬宝珠)
      const postCount = 9;
      for (let i = 0; i <= postCount; i += 1) {
        const px = startX + (span * i) / postCount;
        const deckY = deckYAt(px);
        const railTop = deckY - 22;

        ctx.strokeStyle = '#6ec7cf';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(px, deckY);
        ctx.lineTo(px, railTop);
        ctx.stroke();

        // Onion-shaped bronze/apricot Giboshi cap on alternate posts + ends
        if (i % 2 === 0 || i === postCount) {
          ctx.fillStyle = '#f5cfab';
          ctx.strokeStyle = '#0d1b24';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(px - 4.2, railTop + 1);
          ctx.quadraticCurveTo(px - 4.5, railTop - 5, px, railTop - 9.5);
          ctx.quadraticCurveTo(px + 4.5, railTop - 5, px + 4.2, railTop + 1);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }

      // Upper & Mid Flowing Japanese Handrails along the Circular Curve
      [11, 21].forEach((offset, idx) => {
        ctx.strokeStyle = idx === 1 ? '#f5cfab' : '#dcd0ee';
        ctx.lineWidth = idx === 1 ? 3.4 : 2.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let x = startX; x <= endX; x += 8) {
          const ry = deckYAt(x) - offset;
          if (x === startX) ctx.moveTo(x, ry);
          else ctx.lineTo(x, ry);
        }
        ctx.stroke();
      });

      // Soft Floating Twilight Sparks over Bridge
      for (let i = 0; i < 6; i += 1) {
        const phase = (time * 0.32 + i * 0.17) % 1;
        const fx = 280 + i * 68 + Math.sin(time * 1.7 + i) * 12;
        const fy = 128 - phase * 68;
        ctx.fillStyle = i % 2 === 0 ? '#f5cfab' : '#6ec7cf';
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.65;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.restore();
    }}
  />
);

/** Procedural Mt. Fuji Silhouette, Tokyo Skytree, Waterfront Torii & Gliding Shinkansen Horizon */
const SumiMountains: React.FC = () => (
  <ProceduralCanvas
    width={1440}
    height={240}
    className="sumi-mountains-canvas"
    style={{ width: '100%', height: '100%' }}
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 1440, h / 240);

      // Silhouetted Tokyo Skytree Spire on Right Horizon (x ~ 1145)
      ctx.save();
      ctx.strokeStyle = 'rgba(110, 199, 207, 0.48)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(1134, 224);
      ctx.lineTo(1143, 102);
      ctx.lineTo(1147, 102);
      ctx.lineTo(1156, 224);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(1145, 74);
      ctx.lineTo(1145, 102);
      ctx.stroke();
      ctx.strokeRect(1137, 126, 16, 4);
      ctx.strokeRect(1135, 154, 20, 5);
      ctx.fillStyle = `rgba(110, 199, 207, ${(0.45 + 0.5 * Math.cos(time * 3.2)).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(1145, 73, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Iconic Mt. Fuji silhouette centered gently on the horizon
      const fujiGrad = ctx.createLinearGradient(0, 62, 0, 240);
      fujiGrad.addColorStop(0, 'rgba(220, 208, 238, 0.34)');
      fujiGrad.addColorStop(0.45, 'rgba(72, 155, 163, 0.25)');
      fujiGrad.addColorStop(1, 'rgba(13, 27, 36, 0.04)');
      ctx.fillStyle = fujiGrad;
      ctx.beginPath();
      ctx.moveTo(410, 240);
      ctx.quadraticCurveTo(600, 198, 686, 72);
      ctx.lineTo(754, 72);
      ctx.quadraticCurveTo(840, 198, 1030, 240);
      ctx.closePath();
      ctx.fill();

      // Snow cap in Pastel Lavender & Apricot
      ctx.fillStyle = 'rgba(245, 207, 171, 0.28)';
      ctx.beginPath();
      ctx.moveTo(646, 128);
      ctx.lineTo(686, 72);
      ctx.lineTo(754, 72);
      ctx.lineTo(794, 128);
      ctx.lineTo(758, 118);
      ctx.lineTo(734, 134);
      ctx.lineTo(706, 118);
      ctx.lineTo(676, 134);
      ctx.closePath();
      ctx.fill();

      const drawRidge = (
        baseY: number,
        amp1: number,
        amp2: number,
        freq1: number,
        freq2: number,
        phase: number,
        rgba: string,
        topAlpha: number,
        botAlpha: number
      ) => {
        const grad = ctx.createLinearGradient(0, baseY - amp1 - amp2, 0, 240);
        grad.addColorStop(0, `rgba(${rgba}, ${topAlpha})`);
        grad.addColorStop(0.75, `rgba(${rgba}, ${botAlpha})`);
        grad.addColorStop(1, `rgba(${rgba}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 240);
        for (let x = 0; x <= 1440; x += 24) {
          const u = x / 1440;
          const y =
            baseY -
            Math.abs(Math.sin(u * Math.PI * freq1 + phase)) * amp1 -
            Math.sin(u * Math.PI * freq2 + phase * 1.7) * amp2;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(1440, 240);
        ctx.closePath();
        ctx.fill();
      };

      drawRidge(165, 65, 22, 3.2, 7.5, 0.3 + Math.sin(time * 0.25) * 0.02, '72, 155, 163', 0.24, 0.06);
      drawRidge(192, 48, 16, 4.1, 8.8, 1.1 - Math.sin(time * 0.2) * 0.02, '242, 155, 126', 0.2, 0.05);

      // Elevated Shinkansen Viaduct & Gliding Bullet Train across Tokyo Bay
      ctx.fillStyle = 'rgba(18, 36, 48, 0.72)';
      ctx.fillRect(0, 198, 1440, 5);
      ctx.strokeStyle = 'rgba(110, 199, 207, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 198);
      ctx.lineTo(1440, 198);
      ctx.stroke();

      const trainProgress = ((time * 0.068) % 1.35) - 0.18;
      const tx = trainProgress * 1440;
      const ty = 191;
      ctx.save();
      ctx.translate(tx, ty);
      // Aerodynamic 3-car Shinkansen silhouette
      ctx.fillStyle = 'rgba(246, 241, 250, 0.85)';
      ctx.beginPath();
      ctx.moveTo(-125, 6.5);
      ctx.lineTo(118, 6.5);
      ctx.quadraticCurveTo(136, 6.5, 144, 3);
      ctx.quadraticCurveTo(132, -2, 114, -2);
      ctx.lineTo(-125, -2);
      ctx.closePath();
      ctx.fill();
      // City Pop Teal & Peach livery stripe
      ctx.fillStyle = '#489ba3';
      ctx.fillRect(-125, 3, 256, 1.8);
      ctx.fillStyle = '#f29b7e';
      ctx.fillRect(-125, 1.5, 252, 1.2);
      // Glowing Apricot Passenger Windows
      ctx.fillStyle = '#f5cfab';
      for (let wx = -118; wx <= 106; wx += 9) {
        if (Math.abs(wx + 38) < 3 || Math.abs(wx - 44) < 3) continue;
        ctx.fillRect(wx, -0.4, 5, 1.6);
      }
      // Headlight beam cone
      const beam = ctx.createLinearGradient(142, 3, 195, 3);
      beam.addColorStop(0, 'rgba(245, 207, 171, 0.45)');
      beam.addColorStop(1, 'rgba(245, 207, 171, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(142, 3);
      ctx.lineTo(195, -5);
      ctx.lineTo(195, 11);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Center Waterfront Torii Gate Silhouette (x = 720, y base ~ 170)
      ctx.save();
      ctx.translate(720, 146);
      ctx.fillStyle = 'rgba(242, 155, 126, 0.68)';
      ctx.fillRect(-16, 4, 4, 28);
      ctx.fillRect(12, 4, 4, 28);
      ctx.beginPath();
      ctx.moveTo(-25, 0);
      ctx.quadraticCurveTo(0, 4.5, 25, 0);
      ctx.lineTo(23, 5);
      ctx.quadraticCurveTo(0, 8.5, -23, 5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(245, 207, 171, 0.72)';
      ctx.fillRect(-20, 10, 40, 2.5);
      ctx.restore();

      // Gentle drifting ambient Sakura petals across Tokyo horizon
      for (let i = 0; i < 16; i += 1) {
        const px = ((i * 97 + time * (16 + (i % 4) * 5)) % 1460) - 10;
        const py = 20 + ((i * 31 + time * (9 + (i % 3) * 4)) % 190);
        const rot = time * 1.6 + i;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(rot);
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = i % 2 === 0 ? '#f29b7e' : '#dcd0ee';
        ctx.beginPath();
        ctx.ellipse(0, 0, 3.6, 2.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }}
  />
);

const CROSSING_DURATION_MS = 6400;
const MAX_ACTIVE_TRAVELERS = 6;

interface TravelerInstance {
  id: number;
  kind: TravelerKind;
  direction: 'ltr' | 'rtl';
  startTime: number;
  arrivedLit: boolean;
}

export const PagodaScenery: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const leftPagodaRef = useRef<HTMLDivElement | null>(null);
  const rightPagodaRef = useRef<HTMLDivElement | null>(null);
  const bridgeRef = useRef<HTMLDivElement | null>(null);

  const walkersRef = useRef<TravelerInstance[]>([]);
  const nextTravelerId = useRef(1);
  const nextKindIdx = useRef(0);
  const rafRef = useRef<number | null>(null);
  const doorTimersRef = useRef<{ left?: number; right?: number }>({});

  const [renderedTravelers, setRenderedTravelers] = useState<ActiveTraveler[]>([]);
  const [litDoor, setLitDoor] = useState<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });

  const pulseDoor = useCallback((side: 'left' | 'right', durationMs = 950) => {
    const existing = doorTimersRef.current[side];
    if (existing !== undefined) {
      window.clearTimeout(existing);
    }
    setLitDoor((prev) => ({ ...prev, [side]: true }));
    doorTimersRef.current[side] = window.setTimeout(() => {
      setLitDoor((prev) => ({ ...prev, [side]: false }));
      doorTimersRef.current[side] = undefined;
    }, durationMs);
  }, []);

  const tickWalkers = useCallback(function step(now: number) {
    const stageEl = stageRef.current;
    const leftEl = leftPagodaRef.current;
    const rightEl = rightPagodaRef.current;
    const bridgeEl = bridgeRef.current;

    if (!stageEl || !leftEl || !rightEl || !bridgeEl) {
      rafRef.current = null;
      return;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const leftRect = leftEl.getBoundingClientRect();
    const rightRect = rightEl.getBoundingClientRect();
    const bridgeRect = bridgeEl.getBoundingClientRect();

    const leftDoorX = leftRect.left - stageRect.left + leftRect.width * 0.56;
    const rightDoorX = rightRect.left - stageRect.left + rightRect.width * 0.44;
    const groundY = 14;
    const bridgeStart = bridgeRect.left - stageRect.left + bridgeRect.width * 0.205;
    const bridgeEnd = bridgeRect.left - stageRect.left + bridgeRect.width * 0.795;

    const remaining: TravelerInstance[] = [];
    const nextRendered: ActiveTraveler[] = [];

    for (const w of walkersRef.current) {
      const elapsed = now - w.startTime;
      const t = elapsed / CROSSING_DURATION_MS;
      if (t >= 1) {
        continue;
      }
      remaining.push(w);

      if (t >= 0.91 && !w.arrivedLit) {
        w.arrivedLit = true;
        pulseDoor(w.direction === 'ltr' ? 'right' : 'left', 800);
      }

      const x =
        w.direction === 'ltr'
          ? leftDoorX + (rightDoorX - leftDoorX) * t
          : rightDoorX + (leftDoorX - rightDoorX) * t;

      let yFromBottom = groundY;
      if (x >= bridgeStart && x <= bridgeEnd && bridgeEnd > bridgeStart) {
        const b = (x - bridgeStart) / (bridgeEnd - bridgeStart);
        const archShape = Math.sin(b * Math.PI);
        const deckSvgY = 154 - 52 * archShape;
        const deckPxAboveBottom = ((185 - deckSvgY) / 185) * bridgeRect.height - 2;
        yFromBottom = Math.max(groundY, deckPxAboveBottom);
      }

      const fadeIn = Math.min(1, t / 0.065);
      const fadeOut = Math.min(1, (1 - t) / 0.065);
      const opacity = Math.min(fadeIn, fadeOut);
      const scale = 0.88 + 0.12 * Math.min(fadeIn, fadeOut);
      const walkPhase = elapsed * 0.0085;

      nextRendered.push({
        id: w.id,
        kind: w.kind,
        direction: w.direction,
        x,
        yFromBottom,
        walkPhase,
        opacity,
        scale,
      });
    }

    walkersRef.current = remaining;
    setRenderedTravelers(nextRendered);

    if (remaining.length > 0) {
      rafRef.current = window.requestAnimationFrame(step);
    } else {
      rafRef.current = null;
    }
  }, [pulseDoor]);

  useEffect(() => {
    const timers = doorTimersRef.current;
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (timers.left !== undefined) window.clearTimeout(timers.left);
      if (timers.right !== undefined) window.clearTimeout(timers.right);
    };
  }, []);

  const handlePagodaClick = useCallback(
    (side: 'left' | 'right') => {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      pulseDoor(side, 950);
      if (reducedMotion) return;

      const kind: TravelerKind = nextKindIdx.current % 2 === 0 ? 'man' : 'woman';
      nextKindIdx.current += 1;

      const walker: TravelerInstance = {
        id: nextTravelerId.current++,
        kind,
        direction: side === 'left' ? 'ltr' : 'rtl',
        startTime: performance.now(),
        arrivedLit: false,
      };

      walkersRef.current = [...walkersRef.current.slice(-(MAX_ACTIVE_TRAVELERS - 1)), walker];
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tickWalkers);
      }
    },
    [pulseDoor, tickWalkers]
  );

  return (
    <div ref={stageRef} className="pagoda-stage-3d">
      <div className="scenery-plane plane-ink-mountains" aria-hidden="true">
        <SumiMountains />
      </div>

      <DistantArchitecture />

      <div className="scenery-plane plane-blossom-left">
        <BlossomBranch side="left" />
      </div>
      <div className="scenery-plane plane-blossom-right">
        <BlossomBranch side="right" />
      </div>

      <CourtyardTravelers travelers={renderedTravelers} />

      <div ref={leftPagodaRef} className="scenery-plane plane-pagoda-left">
        <PagodaTower
          side="left"
          isDoorLit={litDoor.left}
          onActivate={() => handlePagodaClick('left')}
        />
      </div>
      <div ref={rightPagodaRef} className="scenery-plane plane-pagoda-right">
        <PagodaTower
          side="right"
          isDoorLit={litDoor.right}
          onActivate={() => handlePagodaClick('right')}
        />
      </div>

      <div ref={bridgeRef} className="scenery-plane plane-bridge" aria-hidden="true">
        <MoonBridgeAndClouds />
      </div>
    </div>
  );
};
