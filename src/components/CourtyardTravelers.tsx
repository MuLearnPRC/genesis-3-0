import React from 'react';

export type TravelerKind = 'man' | 'woman';

export interface ActiveTraveler {
  id: number;
  kind: TravelerKind;
  direction: 'ltr' | 'rtl';
  x: number;
  yFromBottom: number;
  frame: 0 | 1 | 2 | 3;
  opacity: number;
  scale: number;
}

interface PoseAngles {
  frontLeg: number;
  backLeg: number;
  frontArm: number;
  backArm: number;
  bobY: number;
  hemTilt: number;
}

const WALK_POSES: readonly [PoseAngles, PoseAngles, PoseAngles, PoseAngles] = [
  // Frame 0: wide stride, trailing heel lifted
  { frontLeg: -18, backLeg: 20, frontArm: 14, backArm: -16, bobY: -1.2, hemTilt: -3 },
  // Frame 1: passing mid-stance
  { frontLeg: -4, backLeg: 5, frontArm: 4, backArm: -4, bobY: 0, hemTilt: 0 },
  // Frame 2: opposite stride peak
  { frontLeg: 19, backLeg: -17, frontArm: -15, backArm: 15, bobY: -1.4, hemTilt: 3 },
  // Frame 3: recovery pass
  { frontLeg: 5, backLeg: -5, frontArm: -4, backArm: 4, bobY: 0, hemTilt: 0 },
];

/** Man in traditional crimson & charcoal Hanfu with jade trim and topknot */
const ManSprite: React.FC<{ pose: PoseAngles }> = ({ pose }) => (
  <svg viewBox="0 0 64 96" className="traveler-svg" aria-hidden="true">
    <ellipse cx="32" cy="92" rx="14" ry="3.2" fill="rgba(0, 0, 0, 0.45)" />

    <g transform={`translate(0, ${pose.bobY})`}>
      {/* Back trailing arm & crimson sleeve */}
      <g transform={`rotate(${pose.backArm}, 31, 31)`}>
        <path
          d="M 28 30 L 18 51 L 26 54 L 33 34 Z"
          fill="#8E160F"
          stroke="#E8B95E"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M 18 51 L 26 54 L 24 58 L 16 55 Z"
          fill="#2A1B1A"
          stroke="#E8B95E"
          strokeWidth="0.8"
        />
      </g>

      {/* Back leg + upturned traditional cloth shoe */}
      <g transform={`rotate(${pose.backLeg}, 31, 68)`}>
        <path d="M 27 66 L 24 89 L 30 89 L 33 66 Z" fill="#6F120C" />
        <path
          d="M 23 88 L 32 88 C 34 88, 35 86, 35 85 C 33 91, 25 91, 22 90 Z"
          fill="#1F1211"
          stroke="#E8B95E"
          strokeWidth="0.85"
          strokeLinejoin="round"
        />
      </g>

      {/* Flowing lower crimson skirt & dark charcoal front panel */}
      <path
        d={`M 23 44 L ${18 - pose.hemTilt * 0.5} 83 Q 32 86, ${43 + pose.hemTilt * 0.4} 83 L 39 44 Z`}
        fill="#9B1D14"
        stroke="#E8B95E"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <path
        d={`M 28 45 L ${26 - pose.hemTilt * 0.3} 83 Q 33 84, ${38 + pose.hemTilt * 0.3} 82 L 36 45 Z`}
        fill="#2B1C1B"
        stroke="#E8B95E"
        strokeWidth="0.8"
      />

      {/* Front leg + upturned cloth shoe */}
      <g transform={`rotate(${pose.frontLeg}, 33, 68)`}>
        <path d="M 30 66 L 31 89 L 37 89 L 36 66 Z" fill="#8C1810" />
        <path
          d="M 30 89 L 41 89 C 43 89, 45 86, 45 84 C 44 91, 35 92, 29 91 Z"
          fill="#1F1211"
          stroke="#F8D26A"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      </g>

      {/* Upper torso: crimson robe + jade crossed collar + charcoal vest */}
      <path
        d="M 25 27 L 39 27 L 41 45 L 23 45 Z"
        fill="#B42416"
        stroke="#E8B95E"
        strokeWidth="0.9"
      />
      {/* Charcoal vest / shoulder overlay with jade trim */}
      <path
        d="M 25 27 L 32 39 L 39 27 L 41 39 L 38 45 L 24 45 L 23 36 Z"
        fill="#2C1D1B"
        stroke="#2E746B"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Jade crossed lapels */}
      <path
        d="M 29 27 L 35 37 L 38 27"
        fill="none"
        stroke="#2E746B"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Layered gold waist sash */}
      <rect
        x="23.5"
        y="42"
        width="17"
        height="5"
        rx="1"
        fill="#DF9F2B"
        stroke="#3A1D12"
        strokeWidth="0.8"
      />
      <line x1="24" y1="44.5" x2="40" y2="44.5" stroke="#FCE18B" strokeWidth="1" />

      {/* Front wide flowing crimson sleeve & hand */}
      <g transform={`rotate(${pose.frontArm}, 31, 31)`}>
        <path
          d="M 28 29 C 24 38, 22 49, 25 58 L 36 55 C 35 45, 35 35, 33 29 Z"
          fill="#C4251C"
          stroke="#F8D26A"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <path
          d="M 24.5 55 L 35.5 53 L 36 56 L 25 58 Z"
          fill="#2C1D1B"
          stroke="#E8B95E"
          strokeWidth="0.75"
        />
        <circle cx="33.5" cy="59.5" r="2.3" fill="#F0C6A6" />
      </g>

      {/* Neck + side-profile head + black topknot with gold pin */}
      <rect x="29.5" y="21" width="5" height="6" rx="1.5" fill="#EEC2A1" />
      <path
        d="M 27.5 14 C 27.5 9.5, 36.5 9.5, 37.5 14.5 L 38.5 17.5 L 37.5 21.5 C 35.5 23, 29.5 23, 28 20.5 Z"
        fill="#F2CBAF"
        stroke="#5E3524"
        strokeWidth="0.6"
      />
      {/* Hair cap & topknot */}
      <path
        d="M 26.5 16.5 C 26 9.5, 35 8, 37 12.2 C 34 12, 31 13.5, 30 16.5 L 28.5 20.5 Z"
        fill="#160E0F"
      />
      <circle cx="30" cy="8.2" r="3.1" fill="#160E0F" />
      <path d="M 27.2 10.2 L 32.8 10.2" stroke="#C4251C" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="25" y1="8.2" x2="34.5" y2="8.2" stroke="#F8D26A" strokeWidth="1.1" strokeLinecap="round" />
      {/* Eye detail facing right */}
      <line x1="34.2" y1="15.4" x2="36.2" y2="15.2" stroke="#2D1815" strokeWidth="0.9" strokeLinecap="round" />
    </g>
  </svg>
);

/** Woman in traditional crimson & gold Ruqun robe with jade sash & hairpin tassels */
const WomanSprite: React.FC<{ pose: PoseAngles }> = ({ pose }) => (
  <svg viewBox="0 0 64 96" className="traveler-svg" aria-hidden="true">
    <ellipse cx="32" cy="92" rx="15" ry="3.2" fill="rgba(0, 0, 0, 0.45)" />

    <g transform={`translate(0, ${pose.bobY})`}>
      {/* Flowing golden-ochre rear cloak hem */}
      <path
        d={`M 25 46 L ${13 - pose.hemTilt * 0.7} 85 Q 24 88, 34 86 L 36 46 Z`}
        fill="#9F1C14"
        stroke="#F2C86B"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />

      {/* Full pleated golden-ochre skirt over crimson slip */}
      <path
        d={`M 24 44 L ${18 - pose.hemTilt * 0.4} 86 Q 32 88, ${43 + pose.hemTilt * 0.35} 86 L 38 44 Z`}
        fill="#C68A32"
        stroke="#F8D26A"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <path
        d={`M 29 45 L ${28 - pose.hemTilt * 0.25} 86 L 34 86 L 35 45 Z`}
        fill="#9A1A14"
        stroke="#F2C86B"
        strokeWidth="0.7"
      />

      {/* Graceful walking embroidered slipper tip */}
      <g transform={`rotate(${pose.frontLeg * 0.75}, 34, 72)`}>
        <path
          d="M 33 86 L 44 86 C 46 86, 47 84, 47 82.5 C 46 88, 39 89, 33 88.5 Z"
          fill="#8E1610"
          stroke="#F8D26A"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      </g>

      {/* Upper crimson blouse with gold collar trim */}
      <path
        d="M 25 27 L 38 27 L 39 43 L 24 43 Z"
        fill="#9A1B14"
        stroke="#E6B85C"
        strokeWidth="0.9"
      />
      <path
        d="M 29 27 L 35.5 36 L 37.5 27"
        fill="none"
        stroke="#F5C95E"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Jade emerald floral obi waistband */}
      <rect
        x="24"
        y="40.5"
        width="14.5"
        height="5.5"
        rx="1"
        fill="#2D756B"
        stroke="#F8D26A"
        strokeWidth="0.85"
      />
      <path d="M 26.5 43.2 Q 31 41.2, 36 43.2" stroke="#F8D26A" strokeWidth="0.7" fill="none" />

      {/* Flowing wide sleeve + golden silk cuff wrap, gentle arm poise */}
      <g transform={`rotate(${pose.frontArm * 0.65}, 31, 32)`}>
        <path
          d="M 25 32 C 21 40, 20 51, 25 59 L 36 53 C 35 43, 34 34, 31 30 Z"
          fill="#9F1C14"
          stroke="#F8D26A"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {/* Golden silk shawl drape curving around sleeve */}
        <path
          d="M 24 35 C 19 41, 21 50, 27 56 L 30 53 C 26 47, 25 40, 27 34 Z"
          fill="#D49B42"
          stroke="#FCE18B"
          strokeWidth="0.7"
        />
        <circle cx="38" cy="49" r="2" fill="#F4D0B8" />
      </g>

      {/* Neck + delicate side profile face */}
      <rect x="29.5" y="21.5" width="4.5" height="6" rx="1.5" fill="#F4D0B8" />
      <path
        d="M 27.5 14.5 C 27.5 10, 36 10, 37.5 14.8 L 38.5 17.5 L 37.2 21.2 C 35.5 22.8, 29.8 22.8, 28.2 20.5 Z"
        fill="#F4D0B8"
        stroke="#5E3524"
        strokeWidth="0.55"
      />
      {/* Sculpted updo + gold floral crown + dangling hairpin tassels */}
      <path
        d="M 25.5 17 C 24 10.5, 32 7.5, 36 11.8 C 33 12.2, 30.5 14, 29.5 18 L 27.5 21 Z"
        fill="#160E0F"
      />
      <ellipse cx="29.5" cy="8.2" rx="4.2" ry="3.2" fill="#160E0F" />
      <path
        d="M 27.5 8.5 Q 30 5.5, 32.8 8.5 Z"
        fill="#F8D26A"
        stroke="#7A4C10"
        strokeWidth="0.5"
      />
      {/* Crossed gold hairpins + dangling tassel */}
      <line x1="23" y1="6.8" x2="34" y2="11.2" stroke="#F8D26A" strokeWidth="1" strokeLinecap="round" />
      <line x1="23.5" y1="11.5" x2="33.5" y2="7" stroke="#F8D26A" strokeWidth="1" strokeLinecap="round" />
      <line x1="24" y1="11.5" x2="24" y2="19.5" stroke="#F8D26A" strokeWidth="0.9" />
      <circle cx="24" cy="20" r="1" fill="#F8D26A" />
      <line x1="34.2" y1="15.2" x2="36.2" y2="15" stroke="#2D1815" strokeWidth="0.85" strokeLinecap="round" />
      <circle cx="37.2" cy="18.8" r="0.85" fill="#C4251C" />
    </g>
  </svg>
);

interface CourtyardTravelersProps {
  travelers: ActiveTraveler[];
}

/** Animated traditional travelers emerging from pagodas and crossing the moon bridge */
export const CourtyardTravelers: React.FC<CourtyardTravelersProps> = ({ travelers }) => {
  if (travelers.length === 0) return null;

  return (
    <div className="courtyard-travelers-layer" aria-hidden="true">
      {travelers.map((tr) => {
        const pose = WALK_POSES[tr.frame];
        const flip = tr.direction === 'rtl' ? -1 : 1;
        return (
          <div
            key={tr.id}
            className="courtyard-traveler"
            style={{
              opacity: tr.opacity,
              transform: `translate3d(${tr.x.toFixed(1)}px, ${(-tr.yFromBottom).toFixed(1)}px, 0) translateX(-50%) scaleX(${flip}) scale(${tr.scale.toFixed(3)})`,
            }}
          >
            {tr.kind === 'man' ? <ManSprite pose={pose} /> : <WomanSprite pose={pose} />}
          </div>
        );
      })}
    </div>
  );
};
