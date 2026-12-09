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

const PAGODA_TIERS = [
  { y: 78, w: 108, h: 40, lift: 14 },
  { y: 128, w: 130, h: 44, lift: 16 },
  { y: 184, w: 154, h: 48, lift: 18 },
  { y: 246, w: 180, h: 52, lift: 20 },
  { y: 314, w: 208, h: 64, lift: 22 },
] as const;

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
          ? `${side === 'left' ? 'West' : 'East'} pagoda tower, press to send a courtyard traveler across the bridge`
          : undefined
      }
      title={
        onActivate
          ? `Click to summon a traveler toward the ${side === 'left' ? 'east' : 'west'} pagoda`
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

          const roofGrad = ctx.createLinearGradient(20, 70, 240, 340);
          roofGrad.addColorStop(0, '#fce18b');
          roofGrad.addColorStop(0.52, '#df9f2b');
          roofGrad.addColorStop(1, '#9e6210');

          const timberGrad = ctx.createLinearGradient(50, 0, 210, 0);
          timberGrad.addColorStop(0, '#6d1209');
          timberGrad.addColorStop(0.35, '#b42414');
          timberGrad.addColorStop(0.65, '#c42818');
          timberGrad.addColorStop(1, '#661008');

          const baseWash = ctx.createLinearGradient(0, 385, 0, 420);
          baseWash.addColorStop(0, 'rgba(59, 21, 16, 0.88)');
          baseWash.addColorStop(1, 'rgba(30, 11, 9, 0.96)');

          const lanternPulse = 0.78 + 0.22 * Math.sin(time * 2.2 + (side === 'right' ? 1.5 : 0));

          // Calligraphic Spire & Finial
          ctx.strokeStyle = 'rgba(248, 210, 106, 0.62)';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(130, 6);
          ctx.bezierCurveTo(128.4, 20, 131.6, 34, 130, 56);
          ctx.stroke();

          ctx.strokeStyle = '#df9f2b';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(130, 7);
          ctx.bezierCurveTo(129, 19, 131, 34, 130, 55);
          ctx.stroke();

          ctx.lineWidth = 1.2;
          ctx.strokeStyle = 'rgba(248, 210, 106, 0.62)';
          ctx.fillStyle = '#f8d26a';
          ctx.beginPath();
          ctx.moveTo(123, 19);
          ctx.quadraticCurveTo(130, 15, 137, 19);
          ctx.quadraticCurveTo(130, 23, 123, 19);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#df9f2b';
          ctx.beginPath();
          ctx.moveTo(120, 29);
          ctx.quadraticCurveTo(130, 24, 140, 29);
          ctx.quadraticCurveTo(130, 34, 120, 29);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = roofGrad;
          ctx.beginPath();
          ctx.moveTo(118, 52);
          ctx.quadraticCurveTo(126, 42, 130, 33);
          ctx.quadraticCurveTo(134, 42, 142, 52);
          ctx.quadraticCurveTo(130, 49, 118, 52);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // 5 Pagoda Tiers
          PAGODA_TIERS.forEach((tier, idx) => {
            const cx = 130;
            const halfW = tier.w / 2;
            const roofSpan = halfW + 31;
            const bodyLeft = cx - halfW + 15;
            const bodyWidth = tier.w - 30;
            const bodyTop = tier.y + 11;
            const bodyBottom = bodyTop + tier.h;
            const isGround = idx === PAGODA_TIERS.length - 1;

            // Tapered timber wall
            ctx.fillStyle = timberGrad;
            ctx.strokeStyle = 'rgba(248, 210, 106, 0.62)';
            ctx.lineWidth = 1.7;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(bodyLeft + 1, bodyTop);
            ctx.quadraticCurveTo(cx, bodyTop - 1, bodyLeft + bodyWidth - 1, bodyTop);
            ctx.quadraticCurveTo(bodyLeft + bodyWidth + 1, bodyTop + tier.h * 0.55, bodyLeft + bodyWidth, bodyBottom);
            ctx.quadraticCurveTo(cx, bodyBottom + 1.2, bodyLeft, bodyBottom);
            ctx.quadraticCurveTo(bodyLeft - 1, bodyTop + tier.h * 0.55, bodyLeft + 1, bodyTop);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Vertical timber grain accents
            ctx.strokeStyle = 'rgba(74, 13, 7, 0.45)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(bodyLeft + 5, bodyTop + 4);
            ctx.quadraticCurveTo(bodyLeft + 4.5, bodyTop + tier.h * 0.5, bodyLeft + 5, bodyBottom - 4);
            ctx.moveTo(bodyLeft + bodyWidth - 5, bodyTop + 4);
            ctx.quadraticCurveTo(bodyLeft + bodyWidth - 4.5, bodyTop + tier.h * 0.5, bodyLeft + bodyWidth - 5, bodyBottom - 4);
            ctx.stroke();

            // Glowing window / ground door
            ctx.save();
            ctx.shadowColor = isDoorLit && isGround ? 'rgba(255, 234, 159, 0.95)' : `rgba(255, 158, 44, ${0.75 * lanternPulse})`;
            ctx.shadowBlur = isDoorLit && isGround ? 14 : 8;
            ctx.fillStyle = isDoorLit && isGround ? '#ffea9f' : '#ffb24a';
            ctx.strokeStyle = 'rgba(248, 210, 106, 0.62)';
            ctx.lineWidth = 1.2;

            if (isGround) {
              ctx.beginPath();
              ctx.moveTo(cx - 17, bodyBottom);
              ctx.lineTo(cx - 17, bodyBottom - 26);
              ctx.quadraticCurveTo(cx, bodyBottom - 40, cx + 17, bodyBottom - 26);
              ctx.lineTo(cx + 17, bodyBottom);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            } else {
              const winW = Math.min(28, bodyWidth * 0.36);
              ctx.beginPath();
              ctx.roundRect(cx - winW / 2, bodyTop + 9, winW, tier.h - 17, 3);
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();

            // Jade under-eave brackets
            ctx.fillStyle = '#257068';
            ctx.strokeStyle = 'rgba(248, 210, 106, 0.62)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(bodyLeft - 4, bodyTop + 3);
            ctx.lineTo(bodyLeft + 10, bodyTop + 3);
            ctx.lineTo(bodyLeft + 5, bodyTop + 10);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(bodyLeft + bodyWidth + 4, bodyTop + 3);
            ctx.lineTo(bodyLeft + bodyWidth - 10, bodyTop + 3);
            ctx.lineTo(bodyLeft + bodyWidth - 5, bodyTop + 10);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Sweeping upturned roof eave
            ctx.fillStyle = roofGrad;
            ctx.strokeStyle = 'rgba(248, 210, 106, 0.62)';
            ctx.lineWidth = 1.7;
            ctx.beginPath();
            ctx.moveTo(cx - roofSpan, tier.y - tier.lift + 11);
            ctx.bezierCurveTo(
              cx - halfW * 0.85,
              tier.y - 3,
              cx - halfW * 0.35,
              tier.y - 17,
              cx,
              tier.y - 23
            );
            ctx.bezierCurveTo(
              cx + halfW * 0.35,
              tier.y - 17,
              cx + halfW * 0.85,
              tier.y - 3,
              cx + roofSpan,
              tier.y - tier.lift + 11
            );
            ctx.quadraticCurveTo(cx + halfW * 0.72, tier.y + 13, cx, tier.y + 14);
            ctx.quadraticCurveTo(cx - halfW * 0.72, tier.y + 13, cx - roofSpan, tier.y - tier.lift + 11);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Brush ridge highlight
            ctx.strokeStyle = 'rgba(248, 210, 106, 0.75)';
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.moveTo(cx - roofSpan + 4, tier.y - tier.lift + 12);
            ctx.quadraticCurveTo(cx, tier.y + 15, cx + roofSpan - 4, tier.y - tier.lift + 12);
            ctx.stroke();

            // Hanging corner eave lanterns swaying gently
            const eaveSway = Math.sin(time * 2.1 + idx * 0.7) * 1.4;
            [cx - roofSpan + 9, cx + roofSpan - 9].forEach((lx) => {
              const ly = tier.y - tier.lift + 11;
              ctx.strokeStyle = '#df9f2b';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(lx, ly);
              ctx.lineTo(lx + eaveSway, ly + 8);
              ctx.stroke();

              ctx.fillStyle = '#ff9e2c';
              ctx.beginPath();
              ctx.ellipse(lx + eaveSway, ly + 10.5, 2.3, 3.3, 0, 0, Math.PI * 2);
              ctx.fill();
            });
          });

          // Stepped lacquer plinth base
          ctx.fillStyle = baseWash;
          ctx.strokeStyle = 'rgba(248, 210, 106, 0.62)';
          ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.moveTo(28, 389);
          ctx.quadraticCurveTo(130, 385, 232, 389);
          ctx.lineTo(243, 417);
          ctx.quadraticCurveTo(130, 421, 17, 417);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = 'rgba(245, 201, 94, 0.35)';
          ctx.beginPath();
          ctx.moveTo(8, 424);
          ctx.bezierCurveTo(60, 418, 200, 418, 252, 424);
          ctx.bezierCurveTo(200, 428.5, 60, 428.5, 8, 424);
          ctx.closePath();
          ctx.fill();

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

const PETAL_COLORS = ['#E56D61', '#F4ACA2', '#D9433B', '#F8D26A'] as const;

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

          // Calligraphic bark bough & twigs
          ctx.fillStyle = '#4f251e';
          ctx.strokeStyle = 'rgba(248, 210, 106, 0.45)';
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

          ctx.strokeStyle = 'rgba(248, 210, 106, 0.3)';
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

            ctx.fillStyle = '#34a67d';
            ctx.strokeStyle = '#1b654c';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(8, -10, 22, -9, 28, 0);
            ctx.bezierCurveTo(22, 9, 8, 10, 0, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = '#154d39';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(2, 0);
            ctx.quadraticCurveTo(14, -1, 24, 0);
            ctx.stroke();
            ctx.restore();
          });

          // Blossoms
          BRANCH_BLOSSOMS.forEach((b, idx) => {
            const isShed = shedSetRef.current.has(idx);
            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.scale(b.s, b.s);

            if (isShed) {
              ctx.fillStyle = '#9e3a32';
              ctx.beginPath();
              ctx.arc(0, 0, 3.4, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#f8d26a';
              ctx.beginPath();
              ctx.arc(0, 0, 1.6, 0, Math.PI * 2);
              ctx.fill();
            } else {
              const petalSpin = Math.sin(time * 1.4 + idx) * 0.06;
              ctx.rotate(petalSpin);
              for (let p = 0; p < 5; p += 1) {
                const a = (p * Math.PI * 2) / 5 - Math.PI / 2;
                ctx.fillStyle = p % 2 === 0 ? '#e56d61' : '#f4aca2';
                ctx.strokeStyle = '#7a241e';
                ctx.lineWidth = 0.75;
                ctx.beginPath();
                ctx.arc(Math.cos(a) * 7, Math.sin(a) * 7, 5.8, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
              }
              ctx.fillStyle = '#f8d26a';
              ctx.strokeStyle = '#7a241e';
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

/** Procedural Arched Moon Bridge with drifting clouds & rising lantern embers */
const MoonBridgeAndClouds: React.FC = () => (
  <ProceduralCanvas
    width={900}
    height={185}
    fluid
    className="moon-bridge-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 900, h / 185);

      const cloudGrad = ctx.createLinearGradient(0, 122, 0, 180);
      cloudGrad.addColorStop(0, '#fffdf7');
      cloudGrad.addColorStop(1, '#efd9b4');

      // Lower & upper bridge rails
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.52)';
      ctx.lineWidth = 5.4;
      ctx.beginPath();
      ctx.moveTo(148, 152);
      ctx.quadraticCurveTo(315, 108, 450, 61);
      ctx.quadraticCurveTo(585, 108, 752, 152);
      ctx.stroke();

      ctx.strokeStyle = '#dfc79f';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(150, 152);
      ctx.quadraticCurveTo(315, 108, 450, 61);
      ctx.quadraticCurveTo(585, 108, 750, 152);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(248, 210, 106, 0.52)';
      ctx.lineWidth = 6.8;
      ctx.beginPath();
      ctx.moveTo(146, 124);
      ctx.quadraticCurveTo(315, 81, 450, 37);
      ctx.quadraticCurveTo(585, 81, 754, 124);
      ctx.stroke();

      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(148, 124);
      ctx.quadraticCurveTo(315, 81, 450, 37);
      ctx.quadraticCurveTo(585, 81, 752, 124);
      ctx.stroke();

      // Vertical balusters computed along the parabolic arch
      ctx.strokeStyle = '#8b5a18';
      ctx.lineWidth = 3.4;
      for (let x = 175; x <= 725; x += 38) {
        const dist = Math.abs(450 - x);
        const topY = dist < 135 ? 38 + (dist / 135) * 44 : 82 + ((dist - 135) / 165) * 42;
        ctx.beginPath();
        ctx.moveTo(x, topY);
        ctx.lineTo(x, topY + 26);
        ctx.stroke();
      }

      // Arched bridge masonry body
      ctx.fillStyle = '#8f180d';
      ctx.strokeStyle = 'rgba(248, 210, 106, 0.62)';
      ctx.lineWidth = 1.7;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(210, 180);
      ctx.lineTo(210, 146);
      ctx.quadraticCurveTo(330, 105, 450, 63);
      ctx.quadraticCurveTo(570, 105, 690, 146);
      ctx.lineTo(690, 180);
      ctx.lineTo(586, 180);
      ctx.ellipse(450, 180, 136, 108, 0, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#f2cb79';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.ellipse(450, 180, 124, 96, 0, Math.PI, 0, false);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(248, 210, 106, 0.52)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(450, 180, 116, 88, 0, Math.PI, 0, false);
      ctx.stroke();

      // Drifting sculptural clouds flanking the bridge
      const driftL = Math.sin(time * 0.7) * 5;
      ctx.save();
      ctx.translate(driftL, 0);
      ctx.fillStyle = cloudGrad;
      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(40, 180);
      ctx.bezierCurveTo(40, 148, 86, 138, 120, 152);
      ctx.bezierCurveTo(138, 128, 198, 122, 224, 148);
      ctx.bezierCurveTo(254, 136, 304, 150, 308, 180);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(118, 164);
      ctx.bezierCurveTo(134, 150, 168, 150, 184, 164);
      ctx.stroke();
      ctx.restore();

      const driftR = -Math.sin(time * 0.7 + 0.8) * 5;
      ctx.save();
      ctx.translate(driftR, 0);
      ctx.fillStyle = cloudGrad;
      ctx.strokeStyle = '#df9f2b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(860, 180);
      ctx.bezierCurveTo(860, 148, 814, 138, 780, 152);
      ctx.bezierCurveTo(762, 128, 702, 122, 676, 148);
      ctx.bezierCurveTo(646, 136, 596, 150, 592, 180);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(782, 164);
      ctx.bezierCurveTo(766, 150, 732, 150, 716, 164);
      ctx.stroke();
      ctx.restore();

      // Floating gold firefly sparks above bridge arch
      for (let i = 0; i < 8; i += 1) {
        const phase = ((time * 0.35 + i * 0.14) % 1);
        const fx = 280 + i * 48 + Math.sin(time * 1.8 + i) * 14;
        const fy = 150 - phase * 95;
        ctx.fillStyle = i % 2 === 0 ? '#fce18b' : '#ff9e2c';
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.65;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Sweeping sumi-e ground brushstroke
      ctx.fillStyle = 'rgba(245, 201, 94, 0.35)';
      ctx.beginPath();
      ctx.moveTo(24, 181);
      ctx.bezierCurveTo(180, 176, 720, 176, 876, 181);
      ctx.bezierCurveTo(720, 184.5, 180, 184.5, 24, 181);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }}
  />
);

/** Procedural Japanese Sumi-e Sansui Mountain Ridges synthesized via harmonic waves */
const SumiMountains: React.FC = () => (
  <ProceduralCanvas
    width={1440}
    height={240}
    className="sumi-mountains-canvas"
    style={{ width: '100%', height: '100%' }}
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 1440, h / 240);

      const drawRidge = (
        baseY: number,
        amp1: number,
        amp2: number,
        freq1: number,
        freq2: number,
        phase: number,
        topAlpha: number,
        botAlpha: number
      ) => {
        const grad = ctx.createLinearGradient(0, baseY - amp1 - amp2, 0, 240);
        grad.addColorStop(0, `rgba(228, 168, 50, ${topAlpha})`);
        grad.addColorStop(0.75, `rgba(228, 168, 50, ${botAlpha})`);
        grad.addColorStop(1, 'rgba(228, 168, 50, 0)');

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

      drawRidge(165, 75, 24, 3.2, 7.5, 0.3 + Math.sin(time * 0.25) * 0.02, 0.16, 0.04);
      drawRidge(192, 54, 18, 4.1, 8.8, 1.1 - Math.sin(time * 0.2) * 0.02, 0.22, 0.06);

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
    const bridgeStart = bridgeRect.left - stageRect.left + bridgeRect.width * 0.165;
    const bridgeEnd = bridgeRect.left - stageRect.left + bridgeRect.width * 0.835;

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
        const archShape = Math.max(0, 1 - Math.pow(Math.abs(b * 2 - 1), 1.45));
        const deckSvgY = 154 - 93 * archShape;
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
