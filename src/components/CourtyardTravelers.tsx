import React from 'react';
import { ProceduralCanvas } from './ProceduralCanvas';

export type TravelerKind = 'man' | 'woman';

export interface ActiveTraveler {
  id: number;
  kind: TravelerKind;
  direction: 'ltr' | 'rtl';
  x: number;
  yFromBottom: number;
  walkPhase: number;
  opacity: number;
  scale: number;
}

interface KinematicPose {
  frontLeg: number;
  backLeg: number;
  frontArm: number;
  backArm: number;
  bobY: number;
  hemTilt: number;
}

function computePose(walkPhase: number): KinematicPose {
  const s = Math.sin(walkPhase);
  const c = Math.cos(walkPhase);
  return {
    frontLeg: (s * 19 * Math.PI) / 180,
    backLeg: (-s * 18 * Math.PI) / 180,
    frontArm: (-s * 15 * Math.PI) / 180,
    backArm: (s * 16 * Math.PI) / 180,
    bobY: -Math.abs(c) * 1.6,
    hemTilt: s * 3.4,
  };
}

function drawManCharacter(ctx: CanvasRenderingContext2D, pose: KinematicPose) {
  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(32, 92, 14, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, pose.bobY);

  // Back arm & City Pop teal haori jacket sleeve
  ctx.save();
  ctx.translate(31, 31);
  ctx.rotate(pose.backArm);
  ctx.translate(-31, -31);
  ctx.fillStyle = '#2b6b74';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.9;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(28, 30);
  ctx.lineTo(18, 51);
  ctx.lineTo(26, 54);
  ctx.lineTo(33, 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#172e3d';
  ctx.beginPath();
  ctx.moveTo(18, 51);
  ctx.lineTo(26, 54);
  ctx.lineTo(24, 58);
  ctx.lineTo(16, 55);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Back leg & geta/sneaker
  ctx.save();
  ctx.translate(31, 68);
  ctx.rotate(pose.backLeg);
  ctx.translate(-31, -68);
  ctx.fillStyle = '#193545';
  ctx.beginPath();
  ctx.moveTo(27, 66);
  ctx.lineTo(24, 89);
  ctx.lineTo(30, 89);
  ctx.lineTo(33, 66);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0d1b24';
  ctx.strokeStyle = '#6ec7cf';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(23, 88);
  ctx.lineTo(32, 88);
  ctx.bezierCurveTo(34, 88, 35, 86, 35, 85);
  ctx.bezierCurveTo(33, 91, 25, 91, 22, 90);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Flowing City Pop Ocean Teal Hakama skirt & twilight panel
  ctx.fillStyle = '#327780';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(23, 44);
  ctx.lineTo(18 - pose.hemTilt * 0.5, 83);
  ctx.quadraticCurveTo(32, 86, 43 + pose.hemTilt * 0.4, 83);
  ctx.lineTo(39, 44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#172e3d';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(28, 45);
  ctx.lineTo(26 - pose.hemTilt * 0.3, 83);
  ctx.quadraticCurveTo(33, 84, 38 + pose.hemTilt * 0.3, 82);
  ctx.lineTo(36, 45);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Front leg & sneaker/tabi
  ctx.save();
  ctx.translate(33, 68);
  ctx.rotate(pose.frontLeg);
  ctx.translate(-33, -68);
  ctx.fillStyle = '#255a61';
  ctx.beginPath();
  ctx.moveTo(30, 66);
  ctx.lineTo(31, 89);
  ctx.lineTo(37, 89);
  ctx.lineTo(36, 66);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0d1b24';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(30, 89);
  ctx.lineTo(41, 89);
  ctx.bezierCurveTo(43, 89, 45, 86, 45, 84);
  ctx.bezierCurveTo(44, 91, 35, 92, 29, 91);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Upper torso & twilight teal haori with peach/apricot collar
  ctx.fillStyle = '#489ba3';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(25, 27);
  ctx.lineTo(39, 27);
  ctx.lineTo(41, 45);
  ctx.lineTo(23, 45);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#172e3d';
  ctx.strokeStyle = '#f29b7e';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(25, 27);
  ctx.lineTo(32, 39);
  ctx.lineTo(39, 27);
  ctx.lineTo(41, 39);
  ctx.lineTo(38, 45);
  ctx.lineTo(24, 45);
  ctx.lineTo(23, 36);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#f29b7e';
  ctx.lineWidth = 2.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(29, 27);
  ctx.lineTo(35, 37);
  ctx.lineTo(38, 27);
  ctx.stroke();

  // Apricot waist sash
  ctx.fillStyle = '#f5cfab';
  ctx.strokeStyle = '#172e3d';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.roundRect(23.5, 42, 17, 5, 1);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#dcd0ee';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(24, 44.5);
  ctx.lineTo(40, 44.5);
  ctx.stroke();

  // Front sleeve & hand
  ctx.save();
  ctx.translate(31, 31);
  ctx.rotate(pose.frontArm);
  ctx.translate(-31, -31);
  ctx.fillStyle = '#489ba3';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(28, 29);
  ctx.bezierCurveTo(24, 38, 22, 49, 25, 58);
  ctx.lineTo(36, 55);
  ctx.bezierCurveTo(35, 45, 35, 35, 33, 29);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#172e3d';
  ctx.strokeStyle = '#f29b7e';
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.moveTo(24.5, 55);
  ctx.lineTo(35.5, 53);
  ctx.lineTo(36, 56);
  ctx.lineTo(25, 58);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f0c6a6';
  ctx.beginPath();
  ctx.arc(33.5, 59.5, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Neck, head & topknot
  ctx.fillStyle = '#eec2a1';
  ctx.beginPath();
  ctx.roundRect(29.5, 21, 5, 6, 1.5);
  ctx.fill();

  ctx.fillStyle = '#f2cbaf';
  ctx.strokeStyle = '#5e3524';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(27.5, 14);
  ctx.bezierCurveTo(27.5, 9.5, 36.5, 9.5, 37.5, 14.5);
  ctx.lineTo(38.5, 17.5);
  ctx.lineTo(37.5, 21.5);
  ctx.bezierCurveTo(35.5, 23, 29.5, 23, 28, 20.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#160e0f';
  ctx.beginPath();
  ctx.moveTo(26.5, 16.5);
  ctx.bezierCurveTo(26, 9.5, 35, 8, 37, 12.2);
  ctx.bezierCurveTo(34, 12, 31, 13.5, 30, 16.5);
  ctx.lineTo(28.5, 20.5);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(30, 8.2, 3.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#f29b7e';
  ctx.lineWidth = 1.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(27.2, 10.2);
  ctx.lineTo(32.8, 10.2);
  ctx.stroke();

  ctx.strokeStyle = '#6ec7cf';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(25, 8.2);
  ctx.lineTo(34.5, 8.2);
  ctx.stroke();

  ctx.strokeStyle = '#2d1815';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(34.2, 15.4);
  ctx.lineTo(36.2, 15.2);
  ctx.stroke();

  ctx.restore();
}

function drawWomanCharacter(ctx: CanvasRenderingContext2D, pose: KinematicPose) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(32, 92, 15, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(0, pose.bobY);

  // Flowing Sunset Peach yukata sleeve hem & Pastel Lavender hakama
  ctx.fillStyle = '#f29b7e';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.9;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(25, 46);
  ctx.lineTo(13 - pose.hemTilt * 0.7, 85);
  ctx.quadraticCurveTo(24, 88, 34, 86);
  ctx.lineTo(36, 46);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Pleated Pastel Lavender skirt
  ctx.fillStyle = '#dcd0ee';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(24, 44);
  ctx.lineTo(18 - pose.hemTilt * 0.4, 86);
  ctx.quadraticCurveTo(32, 88, 43 + pose.hemTilt * 0.35, 86);
  ctx.lineTo(38, 44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#489ba3';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(29, 45);
  ctx.lineTo(28 - pose.hemTilt * 0.25, 86);
  ctx.lineTo(34, 86);
  ctx.lineTo(35, 45);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Embroidered geta sandal / shoe
  ctx.save();
  ctx.translate(34, 72);
  ctx.rotate(pose.frontLeg * 0.75);
  ctx.translate(-34, -72);
  ctx.fillStyle = '#193545';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(33, 86);
  ctx.lineTo(44, 86);
  ctx.bezierCurveTo(46, 86, 47, 84, 47, 82.5);
  ctx.bezierCurveTo(46, 88, 39, 89, 33, 88.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Upper Sunset Peach kimono top
  ctx.fillStyle = '#f29b7e';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(25, 27);
  ctx.lineTo(38, 27);
  ctx.lineTo(39, 43);
  ctx.lineTo(24, 43);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(29, 27);
  ctx.lineTo(35.5, 36);
  ctx.lineTo(37.5, 27);
  ctx.stroke();

  // Ocean Teal obi waistband
  ctx.fillStyle = '#489ba3';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.roundRect(24, 40.5, 14.5, 5.5, 1);
  ctx.fill();
  ctx.stroke();

  // Flowing wide yukata sleeve + Apricot silk ribbon
  ctx.save();
  ctx.translate(31, 32);
  ctx.rotate(pose.frontArm * 0.65);
  ctx.translate(-31, -32);
  ctx.fillStyle = '#f29b7e';
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(25, 32);
  ctx.bezierCurveTo(21, 40, 20, 51, 25, 59);
  ctx.lineTo(36, 53);
  ctx.bezierCurveTo(35, 43, 34, 34, 31, 30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#6ec7cf';
  ctx.strokeStyle = '#dcd0ee';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(24, 35);
  ctx.bezierCurveTo(19, 41, 21, 50, 27, 56);
  ctx.lineTo(30, 53);
  ctx.bezierCurveTo(26, 47, 25, 40, 27, 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f4d0b8';
  ctx.beginPath();
  ctx.arc(38, 49, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Neck, face, updo & dangling hairpin tassel
  ctx.fillStyle = '#f4d0b8';
  ctx.beginPath();
  ctx.roundRect(29.5, 21.5, 4.5, 6, 1.5);
  ctx.fill();

  ctx.strokeStyle = '#5e3524';
  ctx.lineWidth = 0.55;
  ctx.beginPath();
  ctx.moveTo(27.5, 14.5);
  ctx.bezierCurveTo(27.5, 10, 36, 10, 37.5, 14.8);
  ctx.lineTo(38.5, 17.5);
  ctx.lineTo(37.2, 21.2);
  ctx.bezierCurveTo(35.5, 22.8, 29.8, 22.8, 28.2, 20.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#160e0f';
  ctx.beginPath();
  ctx.moveTo(25.5, 17);
  ctx.bezierCurveTo(24, 10.5, 32, 7.5, 36, 11.8);
  ctx.bezierCurveTo(33, 12.2, 30.5, 14, 29.5, 18);
  ctx.lineTo(27.5, 21);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(29.5, 8.2, 4.2, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f5cfab';
  ctx.strokeStyle = '#172e3d';
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(27.5, 8.5);
  ctx.quadraticCurveTo(30, 5.5, 32.8, 8.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const tasselSwing = pose.hemTilt * 0.4;
  ctx.strokeStyle = '#dcd0ee';
  ctx.lineWidth = 1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(23, 6.8);
  ctx.lineTo(34, 11.2);
  ctx.moveTo(23.5, 11.5);
  ctx.lineTo(33.5, 7);
  ctx.moveTo(24, 11.5);
  ctx.lineTo(24 - tasselSwing, 19.5);
  ctx.stroke();

  ctx.fillStyle = '#f5cfab';
  ctx.beginPath();
  ctx.arc(24 - tasselSwing, 20, 1, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#172e3d';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(34.2, 15.2);
  ctx.lineTo(36.2, 15);
  ctx.stroke();

  ctx.fillStyle = '#f29b7e';
  ctx.beginPath();
  ctx.arc(37.2, 18.8, 0.85, 0, Math.PI * 2);
  ctx.fill();

  // Traditional Japanese Wagasa Paper Parasol held over shoulder
  ctx.save();
  ctx.translate(31, 34);
  ctx.rotate(-0.28 + pose.hemTilt * 0.012);
  // Bamboo Shaft
  ctx.strokeStyle = '#f5cfab';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(-4, -34);
  ctx.stroke();
  // Pastel Sunset Parasol Canopy
  ctx.beginPath();
  ctx.moveTo(-25, -24);
  ctx.quadraticCurveTo(-4, -40, 17, -24);
  ctx.quadraticCurveTo(-4, -21, -25, -24);
  ctx.closePath();
  const parasolGrad = ctx.createLinearGradient(-25, -36, 17, -22);
  parasolGrad.addColorStop(0, '#f29b7e');
  parasolGrad.addColorStop(0.52, '#f5cfab');
  parasolGrad.addColorStop(1, '#dcd0ee');
  ctx.fillStyle = parasolGrad;
  ctx.fill();
  ctx.strokeStyle = '#489ba3';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

interface CourtyardTravelersProps {
  travelers: ActiveTraveler[];
}

/** Procedural Canvas layer rendering articulated travelers crossing the Moon Bridge */
export const CourtyardTravelers: React.FC<CourtyardTravelersProps> = ({ travelers }) => {
  if (travelers.length === 0) return null;

  return (
    <div className="courtyard-travelers-layer" aria-hidden="true">
      <ProceduralCanvas
        className="courtyard-travelers-canvas"
        style={{ width: '100%', height: '100%' }}
        draw={(ctx, _w, h) => {
          const baseScale = h > 0 && window.innerWidth <= 1120 ? 66 / 96 : 75 / 96;
          for (const tr of travelers) {
            const pose = computePose(tr.walkPhase);
            const flip = tr.direction === 'rtl' ? -1 : 1;
            const spriteScale = baseScale * tr.scale;

            ctx.save();
            ctx.globalAlpha = tr.opacity;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
            ctx.shadowBlur = 6;
            ctx.shadowOffsetY = 2;
            ctx.translate(tr.x, h - tr.yFromBottom);
            ctx.scale(flip * spriteScale, spriteScale);
            ctx.translate(-32, -96);

            if (tr.kind === 'man') {
              drawManCharacter(ctx, pose);
            } else {
              drawWomanCharacter(ctx, pose);
            }
            ctx.restore();
          }
        }}
      />
    </div>
  );
};
