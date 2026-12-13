import React from 'react';
import { ProceduralCanvas } from './ProceduralCanvas';

/** 1. Retro Tokyo Record Shop & Arcade (レコード) in Ocean Teal & Sunset Peach Neon */
const TokyoRecordShopCanvas: React.FC = () => (
  <ProceduralCanvas
    width={120}
    height={82}
    fluid
    className="distant-house-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 120, h / 82);
      const pulse = 0.5 + 0.5 * Math.sin(time * 2.4 + 0.4);

      // Ground shadow
      ctx.fillStyle = 'rgba(7, 16, 24, 0.72)';
      ctx.beginPath();
      ctx.ellipse(60, 79, 54, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Main 2-story boxy Showa/80s Tokyo corner facade
      const wallGrad = ctx.createLinearGradient(18, 22, 102, 76);
      wallGrad.addColorStop(0, '#193545');
      wallGrad.addColorStop(0.55, '#254f5e');
      wallGrad.addColorStop(1, '#122430');
      ctx.fillStyle = wallGrad;
      ctx.strokeStyle = 'rgba(110, 199, 207, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(18, 20, 84, 57, 2);
      ctx.fill();
      ctx.stroke();

      // Rooftop AC unit & parapet rail
      ctx.fillStyle = '#0d1b24';
      ctx.fillRect(24, 13, 14, 7);
      ctx.strokeRect(24, 13, 14, 7);
      ctx.strokeStyle = '#dcd0ee';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(16, 17);
      ctx.lineTo(104, 17);
      ctx.stroke();

      // Pastel Lavender & Peach Awning Stripe above ground storefront
      for (let i = 0; i < 6; i += 1) {
        ctx.fillStyle = i % 2 === 0 ? '#f29b7e' : '#dcd0ee';
        ctx.fillRect(20 + i * 13.3, 44, 13.3, 6.5);
      }

      // Glowing storefront & upper studio windows
      ctx.save();
      ctx.shadowColor = `rgba(242, 155, 126, ${0.55 + pulse * 0.28})`;
      ctx.shadowBlur = 7 + pulse * 3;
      ctx.fillStyle = pulse > 0.45 ? '#f5cfab' : '#f29b7e';
      ctx.fillRect(25, 25, 19, 13);
      ctx.fillRect(50, 25, 19, 13);
      ctx.fillStyle = '#6ec7cf';
      ctx.fillRect(75, 25, 18, 13);

      // Warm illuminated ground glass shopfront
      ctx.fillStyle = 'rgba(245, 207, 171, 0.88)';
      ctx.fillRect(24, 54, 48, 22);
      ctx.restore();

      // Vertical Neon Signboard on Right Edge
      ctx.save();
      ctx.shadowColor = 'rgba(110, 199, 207, 0.78)';
      ctx.shadowBlur = 8;
      ctx.fillStyle = '#0d1b24';
      ctx.strokeStyle = '#6ec7cf';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(88, 22, 18, 42, 2.5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f29b7e';
      ctx.font = '700 8px sans-serif';
      ctx.textAlign = 'center';
      ['東', '京', '音', '楽'].forEach((ch, idx) => {
        ctx.fillText(ch, 97, 32 + idx * 9.5);
      });
      ctx.restore();

      ctx.restore();
    }}
  />
);

/** 2. Retro Tokyo Telecom / City Pop Highrise Spire */
const TokyoSpireTowerCanvas: React.FC = () => (
  <ProceduralCanvas
    width={90}
    height={112}
    fluid
    className="distant-house-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 90, h / 112);
      const blink = 0.5 + 0.5 * Math.sin(time * 3.4);

      ctx.fillStyle = 'rgba(7, 16, 24, 0.72)';
      ctx.beginPath();
      ctx.ellipse(45, 109, 32, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tall Pastel-Teal Highrise Shaft
      const towerGrad = ctx.createLinearGradient(25, 26, 65, 108);
      towerGrad.addColorStop(0, '#232544');
      towerGrad.addColorStop(0.5, '#193545');
      towerGrad.addColorStop(1, '#0d1b24');
      ctx.fillStyle = towerGrad;
      ctx.strokeStyle = 'rgba(220, 208, 238, 0.65)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(26, 30, 38, 76, 2);
      ctx.fill();
      ctx.stroke();

      // Stepped Crown Deck
      ctx.fillStyle = '#2d4b5e';
      ctx.fillRect(32, 21, 26, 9);
      ctx.strokeRect(32, 21, 26, 9);

      // Vertical Antenna & Blinking Aviation Beacon
      ctx.strokeStyle = '#6ec7cf';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(45, 6);
      ctx.lineTo(45, 21);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(45, 6, 2.5 + blink * 0.8, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(242, 155, 126, ${0.45 + blink * 0.55})`;
      ctx.fill();

      // Illuminated 80s Apartment Window Grid
      for (let row = 0; row < 6; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          const lit = (row * 3 + col) % 4 !== 1;
          ctx.fillStyle = lit
            ? (row + col) % 2 === 0
              ? '#f5cfab'
              : '#6ec7cf'
            : 'rgba(13, 27, 36, 0.65)';
          ctx.fillRect(31 + col * 10, 36 + row * 11, 6.5, 6.5);
        }
      }

      ctx.restore();
    }}
  />
);

/** 3. Tokyo Twilight Jazz Kissaten & Izakaya Bar (喫茶 / 3.0) */
const TokyoKissatenCanvas: React.FC = () => (
  <ProceduralCanvas
    width={96}
    height={106}
    fluid
    className="distant-house-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 96, h / 106);
      const flicker = 0.5 + 0.5 * Math.sin(time * 2.2 + 2.3);

      ctx.fillStyle = 'rgba(7, 16, 24, 0.72)';
      ctx.beginPath();
      ctx.ellipse(48, 103, 38, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Main Timber-Concrete Cafe Building
      const wallGrad = ctx.createLinearGradient(22, 34, 74, 98);
      wallGrad.addColorStop(0, '#172e3d');
      wallGrad.addColorStop(1, '#232544');
      ctx.fillStyle = wallGrad;
      ctx.strokeStyle = '#f29b7e';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(22, 34, 52, 66, 2);
      ctx.fill();
      ctx.stroke();

      // Sloped Tiles Canopy Over Entrance
      ctx.fillStyle = '#489ba3';
      ctx.strokeStyle = '#f5cfab';
      ctx.beginPath();
      ctx.moveTo(16, 62);
      ctx.lineTo(80, 62);
      ctx.lineTo(75, 53);
      ctx.lineTo(21, 53);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Warm Peach/Apricot Shoji Doorway & Neon Cafe Sign
      ctx.save();
      ctx.shadowColor = `rgba(245, 207, 171, ${0.55 + flicker * 0.3})`;
      ctx.shadowBlur = 8;
      ctx.fillStyle = '#f5cfab';
      ctx.fillRect(34, 68, 28, 30);
      ctx.fillStyle = '#6ec7cf';
      ctx.fillRect(28, 40, 16, 10);
      ctx.fillStyle = '#dcd0ee';
      ctx.fillRect(51, 40, 16, 10);
      ctx.restore();

      // Curtain Noren flaps at door top
      for (let i = 0; i < 3; i += 1) {
        ctx.fillStyle = i === 1 ? '#f29b7e' : '#172e3d';
        ctx.fillRect(34 + i * 9.3, 66, 8.2, 8);
      }

      // Hanging glowing chochin lantern outside door
      const swing = Math.sin(time * 2.1) * 1.1;
      ctx.fillStyle = '#f29b7e';
      ctx.strokeStyle = '#f5cfab';
      ctx.beginPath();
      ctx.ellipse(22 + swing, 74, 3.6, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rooftop billboard
      ctx.fillStyle = '#0d1b24';
      ctx.strokeStyle = '#dcd0ee';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(29, 17, 38, 13, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f5cfab';
      ctx.font = '700 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('FM 3.0', 48, 26.5);

      ctx.restore();
    }}
  />
);

/** 4. Shinjuku Sunset Observation Tower */
const ShinjukuTowerCanvas: React.FC = () => (
  <ProceduralCanvas
    width={104}
    height={110}
    fluid
    className="distant-house-canvas"
    draw={(ctx, w, h, { time }) => {
      ctx.save();
      ctx.scale(w / 104, h / 110);
      const flicker = 0.5 + 0.5 * Math.sin(time * 2.6 + 1.8);

      ctx.fillStyle = 'rgba(7, 16, 24, 0.72)';
      ctx.beginPath();
      ctx.ellipse(52, 107, 42, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Layered 80s Skyscraper Tiers
      const glassGrad = ctx.createLinearGradient(24, 24, 80, 102);
      glassGrad.addColorStop(0, '#2a3e59');
      glassGrad.addColorStop(0.5, '#193545');
      glassGrad.addColorStop(1, '#0d1b24');
      ctx.fillStyle = glassGrad;
      ctx.strokeStyle = 'rgba(245, 207, 171, 0.6)';
      ctx.lineWidth = 1.1;

      ctx.fillRect(24, 52, 56, 51);
      ctx.strokeRect(24, 52, 56, 51);

      ctx.fillRect(31, 28, 42, 24);
      ctx.strokeRect(31, 28, 42, 24);

      // Spire needle
      ctx.strokeStyle = '#f29b7e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(52, 9);
      ctx.lineTo(52, 28);
      ctx.stroke();

      // Sunset Window Reflections
      ctx.save();
      ctx.shadowColor = `rgba(220, 208, 238, ${0.5 + flicker * 0.3})`;
      ctx.shadowBlur = 7;
      for (let r = 0; r < 3; r += 1) {
        ctx.fillStyle = r % 2 === 0 ? '#6ec7cf' : '#dcd0ee';
        ctx.fillRect(30, 58 + r * 13, 44, 6);
      }
      ctx.fillStyle = '#f29b7e';
      ctx.fillRect(36, 35, 32, 8);
      ctx.restore();

      ctx.restore();
    }}
  />
);

/** Mid-distance Retro Tokyo City Pop Skyline flanking Tokyo Bay Bridge */
export const DistantArchitecture: React.FC = () => (
  <div className="plane-distant-village" aria-hidden="true">
    <div className="distant-house distant-pavilion">
      <TokyoSpireTowerCanvas />
    </div>
    <div className="distant-house distant-courtyard">
      <TokyoRecordShopCanvas />
    </div>
    <div className="distant-house distant-teahouse">
      <TokyoKissatenCanvas />
    </div>
    <div className="distant-house distant-inn">
      <ShinjukuTowerCanvas />
    </div>
  </div>
);
