import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CourtyardTravelers,
  type ActiveTraveler,
  type TravelerKind,
} from './CourtyardTravelers';
import { DistantArchitecture } from './DistantArchitecture';
import './PagodaScenery.css';

interface PagodaTowerProps {
  side: 'left' | 'right';
  isDoorLit?: boolean;
  onActivate?: () => void;
}

const PagodaTower: React.FC<PagodaTowerProps> = ({
  side,
  isDoorLit = false,
  onActivate,
}) => {
  const tiers = [
    { y: 78, w: 108, h: 40, lift: 14 },
    { y: 128, w: 130, h: 44, lift: 16 },
    { y: 184, w: 154, h: 48, lift: 18 },
    { y: 246, w: 180, h: 52, lift: 20 },
    { y: 314, w: 208, h: 64, lift: 22 },
  ];

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!onActivate) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onActivate();
    }
  };

  return (
    <svg
      viewBox="0 0 260 445"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pagoda-svg pagoda-${side}${isDoorLit ? ' is-door-lit' : ''}`}
      role={onActivate ? 'button' : undefined}
      tabIndex={onActivate ? 0 : undefined}
      aria-label={
        onActivate
          ? `${side === 'left' ? 'West' : 'East'} pagoda tower — press to send a courtyard traveler across the bridge`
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
      {onActivate && (
        <title>
          {`Click to summon a traveler toward the ${side === 'left' ? 'east' : 'west'} pagoda`}
        </title>
      )}
      <defs>
        <linearGradient id={`roofGold-${side}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCE18B" />
          <stop offset="52%" stopColor="#DF9F2B" />
          <stop offset="100%" stopColor="#9E6210" />
        </linearGradient>
        <linearGradient id={`timberRed-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6D1209" />
          <stop offset="35%" stopColor="#B42414" />
          <stop offset="65%" stopColor="#C42818" />
          <stop offset="100%" stopColor="#661008" />
        </linearGradient>
        <linearGradient id={`inkWash-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B1510" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1E0B09" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      {/* Calligraphic Brush Spire & Finial (Xianglun) */}
      <path
        d="M 130 6 C 128.4 20, 131.6 34, 130 56"
        stroke="currentColor"
        className="pagoda-ink-stroke"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 130 7 C 129 19, 131 34, 130 55"
        stroke="#DF9F2B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M 123 19 Q 130 15, 137 19 Q 130 23, 123 19 Z"
        fill="#F8D26A"
        className="pagoda-ink-thin"
      />
      <path
        d="M 120 29 Q 130 24, 140 29 Q 130 34, 120 29 Z"
        fill="#DF9F2B"
        className="pagoda-ink-thin"
      />
      <path
        d="M 118 52 Q 126 42, 130 33 Q 134 42, 142 52 Q 130 49, 118 52 Z"
        fill={`url(#roofGold-${side})`}
        className="pagoda-ink-thin"
      />

      {tiers.map((tier, idx) => {
        const cx = 130;
        const halfW = tier.w / 2;
        const roofSpan = halfW + 31;
        const bodyLeft = cx - halfW + 15;
        const bodyWidth = tier.w - 30;
        const bodyTop = tier.y + 11;
        const bodyBottom = bodyTop + tier.h;
        const isGround = idx === tiers.length - 1;

        return (
          <g key={idx}>
            {/* Hand-brushed Slightly Tapered Timber Walls */}
            <path
              d={`M ${bodyLeft + 1} ${bodyTop}
                  Q ${cx} ${bodyTop - 1}, ${bodyLeft + bodyWidth - 1} ${bodyTop}
                  Q ${bodyLeft + bodyWidth + 1} ${bodyTop + tier.h * 0.55}, ${bodyLeft + bodyWidth} ${bodyBottom}
                  Q ${cx} ${bodyBottom + 1.2}, ${bodyLeft} ${bodyBottom}
                  Q ${bodyLeft - 1} ${bodyTop + tier.h * 0.55}, ${bodyLeft + 1} ${bodyTop} Z`}
              fill={`url(#timberRed-${side})`}
              className="pagoda-ink-outline"
            />

            {/* Dry-brush Vertical Timber Grain Accent */}
            <path
              d={`M ${bodyLeft + 5} ${bodyTop + 4} Q ${bodyLeft + 4.5} ${bodyTop + tier.h * 0.5}, ${bodyLeft + 5} ${bodyBottom - 4}`}
              stroke="#4A0D07"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d={`M ${bodyLeft + bodyWidth - 5} ${bodyTop + 4} Q ${bodyLeft + bodyWidth - 4.5} ${bodyTop + tier.h * 0.5}, ${bodyLeft + bodyWidth - 5} ${bodyBottom - 4}`}
              stroke="#4A0D07"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Arched Calligraphic Lattice Window / Ground Sanctuary Door */}
            {isGround ? (
              <path
                d={`M ${cx - bodyWidth * 0.22} ${bodyBottom}
                    L ${cx - bodyWidth * 0.22} ${bodyTop + 20}
                    Q ${cx} ${bodyTop + 6}, ${cx + bodyWidth * 0.22} ${bodyTop + 20}
                    L ${cx + bodyWidth * 0.22} ${bodyBottom} Z`}
                className="pagoda-window pagoda-door-arch pagoda-ink-thin"
              />
            ) : (
              <path
                d={`M ${cx - bodyWidth * 0.22} ${bodyBottom - 4}
                    L ${cx - bodyWidth * 0.22} ${bodyTop + 14}
                    Q ${cx} ${bodyTop + 5}, ${cx + bodyWidth * 0.22} ${bodyTop + 14}
                    L ${cx + bodyWidth * 0.22} ${bodyBottom - 4}
                    Q ${cx} ${bodyBottom - 2}, ${cx - bodyWidth * 0.22} ${bodyBottom - 4} Z`}
                className="pagoda-window pagoda-ink-thin"
              />
            )}

            {/* Brushed Vermilion & Gold Pillars */}
            <path
              d={`M ${bodyLeft + 10} ${bodyTop + 1} C ${bodyLeft + 9.2} ${bodyTop + tier.h * 0.4}, ${bodyLeft + 10.6} ${bodyTop + tier.h * 0.7}, ${bodyLeft + 10} ${bodyBottom}`}
              stroke="#DF9F2B"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d={`M ${bodyLeft + bodyWidth - 10} ${bodyTop + 1} C ${bodyLeft + bodyWidth - 9.2} ${bodyTop + tier.h * 0.4}, ${bodyLeft + bodyWidth - 10.6} ${bodyTop + tier.h * 0.7}, ${bodyLeft + bodyWidth - 10} ${bodyBottom}`}
              stroke="#DF9F2B"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Jade Ink-Wash Under-Eave Brackets */}
            <path
              d={`M ${cx - roofSpan + 14} ${tier.y + 10} Q ${cx - halfW + 4} ${tier.y + 11}, ${cx - halfW + 15} ${tier.y + 20} L ${cx - halfW + 15} ${tier.y + 11} Z`}
              fill="#266E67"
              className="pagoda-ink-thin"
            />
            <path
              d={`M ${cx + roofSpan - 14} ${tier.y + 10} Q ${cx + halfW - 4} ${tier.y + 11}, ${cx + halfW - 15} ${tier.y + 20} L ${cx + halfW - 15} ${tier.y + 11} Z`}
              fill="#266E67"
              className="pagoda-ink-thin"
            />

            {/* Hanging Calligraphic Corner Wind Bells */}
            <g className="pagoda-eave-bell" strokeLinecap="round">
              <line x1={cx - roofSpan + 8} y1={tier.y + 4} x2={cx - roofSpan + 8} y2={tier.y + 13} stroke="#8F5710" strokeWidth="1" />
              <path d={`M ${cx - roofSpan + 5.5} ${tier.y + 13} Q ${cx - roofSpan + 8} ${tier.y + 10}, ${cx - roofSpan + 10.5} ${tier.y + 13} L ${cx - roofSpan + 11} ${tier.y + 17} Q ${cx - roofSpan + 8} ${tier.y + 18}, ${cx - roofSpan + 5} ${tier.y + 17} Z`} fill="#F8D26A" stroke="#5A280A" strokeWidth="0.9" />
              <line x1={cx + roofSpan - 8} y1={tier.y + 4} x2={cx + roofSpan - 8} y2={tier.y + 13} stroke="#8F5710" strokeWidth="1" />
              <path d={`M ${cx + roofSpan - 10.5} ${tier.y + 13} Q ${cx + roofSpan - 8} ${tier.y + 10}, ${cx + roofSpan - 5.5} ${tier.y + 13} L ${cx + roofSpan - 5} ${tier.y + 17} Q ${cx + roofSpan - 8} ${tier.y + 18}, ${cx + roofSpan - 11} ${tier.y + 17} Z`} fill="#F8D26A" stroke="#5A280A" strokeWidth="0.9" />
            </g>

            {/* Sweeping Calligraphic Flying Eaves (飞檐) with Upturned Brush Flicks */}
            <path
              d={`M ${cx - roofSpan - 5} ${tier.y - 3}
                  C ${cx - roofSpan + 6} ${tier.y + 8}, ${cx - halfW * 0.56} ${tier.y + 11}, ${cx} ${tier.y - tier.lift}
                  C ${cx + halfW * 0.56} ${tier.y + 11}, ${cx + roofSpan - 6} ${tier.y + 8}, ${cx + roofSpan + 5} ${tier.y - 3}
                  C ${cx + roofSpan - 2} ${tier.y + 8}, ${cx + halfW * 0.68} ${tier.y + 16}, ${cx} ${tier.y + 13}
                  C ${cx - halfW * 0.68} ${tier.y + 16}, ${cx - roofSpan + 2} ${tier.y + 8}, ${cx - roofSpan - 5} ${tier.y - 3} Z`}
              fill={`url(#roofGold-${side})`}
              className="pagoda-ink-outline"
            />

            {/* Expressive Brush-Ink Ridge Line & Tile Rib Strokes */}
            <path
              d={`M ${cx - roofSpan - 3} ${tier.y - 2}
                  Q ${cx - halfW * 0.58} ${tier.y + 10}, ${cx} ${tier.y - tier.lift + 1}
                  Q ${cx + halfW * 0.58} ${tier.y + 10}, ${cx + roofSpan + 3} ${tier.y - 2}`}
              className="pagoda-brush-ridge"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={`M ${cx - halfW * 0.42} ${tier.y + 3} Q ${cx - halfW * 0.48} ${tier.y + 9}, ${cx - halfW * 0.54} ${tier.y + 13}
                  M ${cx + halfW * 0.42} ${tier.y + 3} Q ${cx + halfW * 0.48} ${tier.y + 9}, ${cx + halfW * 0.54} ${tier.y + 13}
                  M ${cx} ${tier.y - tier.lift + 4} L ${cx} ${tier.y + 12}`}
              stroke="#7B4509"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Hand-Brushed Stone Terrace & Sweeping Sumi-e Ground Stroke */}
      <path
        d="M 24 392 Q 130 388, 236 392 L 241 407 Q 130 404, 19 407 Z"
        fill="#9F1E10"
        className="pagoda-ink-outline"
      />
      <path
        d="M 12 409 Q 130 405, 248 409 L 253 428 Q 130 424, 7 428 Z"
        fill={`url(#inkWash-${side})`}
        stroke="#D99B26"
        strokeWidth="1.4"
      />
      {/* Expressive Calligraphic Ink Horizon Sweep Under Temple */}
      <path
        d="M 2 433 C 58 426, 198 426, 258 433 C 204 437, 56 437, 2 433 Z"
        className="pagoda-ground-brush"
      />
    </svg>
  );
};

interface BlossomSpec {
  x: number;
  y: number;
  s: number;
}

interface LeafSpec {
  x: number;
  y: number;
  rot: number;
  s: number;
}

interface FallingPetal {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  duration: number;
  color: string;
}

const BRANCH_BLOSSOMS: BlossomSpec[] = [
  { x: 64, y: 42, s: 1.15 },
  { x: 112, y: 66, s: 1.3 },
  { x: 162, y: 26, s: 1.05 },
  { x: 204, y: 102, s: 1.25 },
  { x: 256, y: 126, s: 1.05 },
  { x: 306, y: 138, s: 0.9 },
  { x: 142, y: 140, s: 1.05 },
  { x: 112, y: 178, s: 0.85 },
  { x: 282, y: 82, s: 0.95 },
  { x: 32, y: 82, s: 0.9 },
];

const BRANCH_LEAVES: LeafSpec[] = [
  { x: 40, y: 36, rot: -26, s: 0.95 },
  { x: 128, y: 28, rot: -34, s: 0.9 },
  { x: 196, y: 24, rot: 14, s: 0.92 },
  { x: 146, y: 108, rot: 48, s: 0.88 },
  { x: 246, y: 92, rot: -28, s: 0.9 },
  { x: 292, y: 120, rot: -12, s: 0.85 },
];

const PETAL_COLORS = ['#E56D61', '#F4ACA2', '#EC867A'] as const;

/** Interactive Plum Blossom Bough with falling-petal & auto-regrow Easter eggs */
const BlossomBranch: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const [shedIds, setShedIds] = useState<number[]>([]);
  const [petals, setPetals] = useState<FallingPetal[]>([]);
  const [rustleCount, setRustleCount] = useState(0);
  const nextPetalId = useRef(1);
  const timersRef = useRef<number[]>([]);
  const regrowTimersRef = useRef<Map<number, number>>(new Map());

  useEffect(() => {
    const regrowMap = regrowTimersRef.current;
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
      timersRef.current = [];
      for (const id of regrowMap.values()) {
        window.clearTimeout(id);
      }
      regrowMap.clear();
    };
  }, []);

  const scheduleRegrow = (indices: number[], baseDelayMs = 1400) => {
    indices.forEach((idx, offset) => {
      const existing = regrowTimersRef.current.get(idx);
      if (existing !== undefined) {
        window.clearTimeout(existing);
      }
      const timer = window.setTimeout(() => {
        setShedIds((prev) => prev.filter((id) => id !== idx));
        regrowTimersRef.current.delete(idx);
      }, baseDelayMs + offset * 140);
      regrowTimersRef.current.set(idx, timer);
    });
  };

  const spawnPetals = (origins: Array<{ x: number; y: number }>, perOrigin: number) => {
    const created: FallingPetal[] = [];
    for (const origin of origins) {
      for (let i = 0; i < perOrigin; i += 1) {
        const duration = 1350 + Math.round(Math.random() * 700);
        created.push({
          id: nextPetalId.current++,
          x: origin.x + (Math.random() - 0.5) * 14,
          y: origin.y + (Math.random() - 0.5) * 10,
          dx: (Math.random() - 0.35) * 76,
          dy: 170 + Math.random() * 145,
          rot: (Math.random() > 0.5 ? 1 : -1) * (150 + Math.round(Math.random() * 240)),
          duration,
          color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        });
      }
    }

    setPetals((prev) => [...prev.slice(-28), ...created]);
    const maxDuration = Math.max(...created.map((p) => p.duration)) + 80;
    const ids = new Set(created.map((p) => p.id));
    const timer = window.setTimeout(() => {
      setPetals((prev) => prev.filter((p) => !ids.has(p.id)));
      timersRef.current = timersRef.current.filter((t) => t !== timer);
    }, maxDuration);
    timersRef.current.push(timer);
  };

  const handleFlowerClick = (idx: number, b: BlossomSpec, event: React.MouseEvent) => {
    event.stopPropagation();
    if (shedIds.includes(idx)) {
      const existing = regrowTimersRef.current.get(idx);
      if (existing !== undefined) {
        window.clearTimeout(existing);
        regrowTimersRef.current.delete(idx);
      }
      setShedIds((prev) => prev.filter((id) => id !== idx));
      return;
    }
    setShedIds((prev) => [...prev, idx]);
    spawnPetals([{ x: b.x, y: b.y }], 5);
    scheduleRegrow([idx], 1500);
  };

  const handleLeafOrBranchClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    setRustleCount((c) => c + 1);

    const available = BRANCH_BLOSSOMS.map((_, i) => i).filter((i) => !shedIds.includes(i));
    const targets = (available.length > 0 ? available : BRANCH_BLOSSOMS.map((_, i) => i))
      .sort(() => Math.random() - 0.5)
      .slice(0, 4);

    setShedIds((prev) => Array.from(new Set([...prev, ...targets])));
    spawnPetals(
      targets.map((i) => BRANCH_BLOSSOMS[i]),
      4
    );
    scheduleRegrow(targets, 1350);
  };

  return (
    <svg
      viewBox="0 0 340 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`blossom-svg blossom-${side}`}
      aria-hidden="true"
    >
      <g key={rustleCount} className={rustleCount > 0 ? 'blossom-branch-rustle' : undefined}>
        <g
          className="blossom-wood-hit"
          onClick={handleLeafOrBranchClick}
        >
          <title>Click branch or leaf to shed petals or replenish blossoms</title>
          {/* Tapered sumi-e calligraphic main bough */}
          <path
            d="M-14 21 C 64 43, 128 62, 206 103 C 242 122, 282 133, 315 139
               C 282 137, 241 128, 203 110 C 126 71, 62 54, -14 32 Z"
            className="blossom-ink-bark"
          />
          <path
            d="M-10 26 C 64 48, 128 66, 204 106 C 240 124, 280 134, 310 139"
            className="blossom-bark-highlight"
            strokeLinecap="round"
          />
          {/* Upper calligraphic twig */}
          <path
            d="M 86 52 C 126 22, 173 14, 215 27 C 174 20, 129 29, 91 57 Z"
            className="blossom-ink-bark"
          />
          {/* Lower-left calligraphic twig */}
          <path
            d="M 139 77 C 151 121, 137 155, 113 181 C 139 156, 157 122, 145 78 Z"
            className="blossom-ink-bark"
          />
          {/* Outer upper-right twig */}
          <path
            d="M 230 116 C 253 86, 283 72, 317 73 C 284 77, 256 91, 234 119 Z"
            className="blossom-ink-bark"
          />
        </g>

        {BRANCH_LEAVES.map((leaf, idx) => (
          <g
            key={idx}
            transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}
            className="blossom-leaf-hit"
            onClick={handleLeafOrBranchClick}
          >
            <title>
              {shedIds.length > 0
                ? 'Click leaf to replenish blossoms'
                : 'Click leaf to scatter petals'}
            </title>
            <circle cx="14" cy="0" r="17" fill="transparent" />
            <path
              d="M 0 0 C 8 -10, 22 -9, 28 0 C 22 9, 8 10, 0 0 Z"
              className="blossom-leaf-blade"
            />
            <path
              d="M 2 0 Q 14 -1, 24 0"
              className="blossom-leaf-vein"
              strokeLinecap="round"
            />
          </g>
        ))}

        {BRANCH_BLOSSOMS.map((b, i) => {
          const isShed = shedIds.includes(i);
          return (
            <g
              key={i}
              transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}
              className={`blossom-flower-hit ${isShed ? 'is-shed' : 'is-blooming'}`}
              onClick={(e) => handleFlowerClick(i, b, e)}
            >
              <title>{isShed ? 'Click bud to replenish blossom' : 'Click blossom to shed petals'}</title>
              <circle cx="0" cy="0" r="16" fill="transparent" />
              <g className="blossom-bud">
                <circle cx="0" cy="0" r="3.4" fill="#9E3A32" />
                <circle cx="0" cy="0" r="1.6" fill="#F8D26A" />
              </g>
              <g className="blossom-petals-group">
                <circle cx="0" cy="-7" r="6" fill="#E56D61" className="blossom-petal-ink" />
                <circle cx="6.8" cy="-2" r="6" fill="#F4ACA2" className="blossom-petal-ink" />
                <circle cx="4.2" cy="6.2" r="6" fill="#E56D61" className="blossom-petal-ink" />
                <circle cx="-4.2" cy="6.2" r="6" fill="#F4ACA2" className="blossom-petal-ink" />
                <circle cx="-6.8" cy="-2" r="6" fill="#E56D61" className="blossom-petal-ink" />
                <circle cx="0" cy="0" r="3.2" fill="#F8D26A" stroke="#7A241E" strokeWidth="0.8" />
              </g>
            </g>
          );
        })}
      </g>

      {petals.map((petal) => (
        <g
          key={petal.id}
          transform={`translate(${petal.x.toFixed(1)}, ${petal.y.toFixed(1)})`}
          className="falling-petal-wrap"
        >
          <ellipse
            cx="0"
            cy="0"
            rx="5.2"
            ry="3.6"
            fill={petal.color}
            className="falling-petal"
            style={
              {
                '--petal-dx': `${petal.dx.toFixed(1)}px`,
                '--petal-dy': `${petal.dy.toFixed(1)}px`,
                '--petal-rot': `${petal.rot}deg`,
                '--petal-dur': `${petal.duration}ms`,
              } as React.CSSProperties
            }
          />
        </g>
      ))}
    </svg>
  );
};

const MoonBridgeAndClouds: React.FC = () => (
  <svg
    viewBox="0 0 900 185"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="moon-bridge-svg"
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFDF7" />
        <stop offset="100%" stopColor="#EFD9B4" />
      </linearGradient>
    </defs>

    {/* Ink-outlined lower & upper bridge rails */}
    <path
      d="M 148 152 Q 315 108, 450 61 Q 585 108, 752 152"
      className="bridge-ink-rail"
      strokeWidth="5.4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 150 152 Q 315 108, 450 61 Q 585 108, 750 152"
      stroke="#DFC79F"
      strokeWidth="3.2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 146 124 Q 315 81, 450 37 Q 585 81, 754 124"
      className="bridge-ink-rail"
      strokeWidth="6.8"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 148 124 Q 315 81, 450 37 Q 585 81, 752 124"
      stroke="#DF9F2B"
      strokeWidth="4.2"
      strokeLinecap="round"
      fill="none"
    />

    {[175, 210, 245, 280, 315, 355, 395, 450, 505, 545, 585, 620, 655, 690, 725].map(
      (x) => {
        const dist = Math.abs(450 - x);
        const topY = dist < 135 ? 38 + (dist / 135) * 44 : 82 + ((dist - 135) / 165) * 42;
        return (
          <line
            key={x}
            x1={x}
            y1={topY}
            x2={x}
            y2={topY + 26}
            stroke="#8B5A18"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        );
      }
    )}

    {/* Arched bridge body with calligraphic ink contour */}
    <path
      d="M 210 180 L 210 146 Q 330 105, 450 63 Q 570 105, 690 146 L 690 180 L 586 180 A 136 108 0 0 0 314 180 Z"
      fill="#8F180D"
      className="pagoda-ink-outline"
    />
    <path
      d="M 326 180 A 124 96 0 0 1 574 180"
      stroke="#F2CB79"
      strokeWidth="3.8"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M 334 180 A 116 88 0 0 1 566 180"
      className="bridge-ink-rail"
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
    />

    {/* Sculptural ink-trimmed clouds */}
    <g>
      <path
        d="M 40 180 C 40 148, 86 138, 120 152 C 138 128, 198 122, 224 148 C 254 136, 304 150, 308 180 Z"
        fill="url(#cloudGrad)"
        className="bridge-cloud-stroke"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M 118 164 C 134 150, 168 150, 184 164"
        className="bridge-cloud-stroke"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>

    <g>
      <path
        d="M 860 180 C 860 148, 814 138, 780 152 C 762 128, 702 122, 676 148 C 646 136, 596 150, 592 180 Z"
        fill="url(#cloudGrad)"
        className="bridge-cloud-stroke"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M 782 164 C 766 150, 732 150, 716 164"
        className="bridge-cloud-stroke"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>

    {/* Sweeping sumi-e ink ground line beneath the moon bridge */}
    <path
      d="M 24 181 C 180 176, 720 176, 876 181 C 720 184.5, 180 184.5, 24 181 Z"
      className="pagoda-ground-brush"
    />
  </svg>
);

/** Distant Japanese Sumi-e Sansui Ink-Wash Mountain Silhouette */
const SumiMountains: React.FC = () => (
  <svg
    viewBox="0 0 1440 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="sumi-mountains-svg"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="sumiPeakFar" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
        <stop offset="75%" stopColor="currentColor" stopOpacity="0.04" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="sumiPeakNear" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
        <stop offset="80%" stopColor="currentColor" stopOpacity="0.06" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Distant misty mountain ridge */}
    <path
      d="M 0 240 L 0 165 Q 140 85, 290 135 Q 430 45, 595 128 Q 730 70, 880 120 Q 1050 38, 1215 118 Q 1340 80, 1440 138 L 1440 240 Z"
      fill="url(#sumiPeakFar)"
    />
    {/* Closer sumi-e ink ridge */}
    <path
      d="M 0 240 L 0 192 Q 185 118, 355 174 Q 515 112, 690 176 Q 890 108, 1085 172 Q 1275 114, 1440 178 L 1440 240 Z"
      fill="url(#sumiPeakNear)"
    />
  </svg>
);

const CROSSING_DURATION_MS = 6400;
const FRAME_INTERVAL_MS = 155;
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
        // Matches MoonBridgeAndClouds handrail deck arch (y = 152 rising to y = 61 on 185 viewBox)
        const archShape = Math.max(0, 1 - Math.pow(Math.abs(b * 2 - 1), 1.45));
        const deckSvgY = 154 - 93 * archShape;
        const deckPxAboveBottom = ((185 - deckSvgY) / 185) * bridgeRect.height - 2;
        yFromBottom = Math.max(groundY, deckPxAboveBottom);
      }

      const fadeIn = Math.min(1, t / 0.065);
      const fadeOut = Math.min(1, (1 - t) / 0.065);
      const opacity = Math.min(fadeIn, fadeOut);
      const scale = 0.88 + 0.12 * Math.min(fadeIn, fadeOut);
      const frame = (Math.floor(elapsed / FRAME_INTERVAL_MS) % 4) as 0 | 1 | 2 | 3;

      nextRendered.push({
        id: w.id,
        kind: w.kind,
        direction: w.direction,
        x,
        yFromBottom,
        frame,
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
