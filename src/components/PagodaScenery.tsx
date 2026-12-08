import React from 'react';
import './PagodaScenery.css';

interface PagodaTowerProps {
  side: 'left' | 'right';
}

const PagodaTower: React.FC<PagodaTowerProps> = ({ side }) => {
  const tiers = [
    { y: 74, w: 112, h: 42 },
    { y: 126, w: 134, h: 46 },
    { y: 184, w: 158, h: 50 },
    { y: 248, w: 184, h: 54 },
    { y: 318, w: 214, h: 66 },
  ];

  return (
    <svg
      viewBox="0 0 260 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pagoda-svg pagoda-${side}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`roofGold-${side}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8D26A" />
          <stop offset="60%" stopColor="#E4A832" />
          <stop offset="100%" stopColor="#B87615" />
        </linearGradient>
        <linearGradient id={`timberRed-${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C160B" />
          <stop offset="50%" stopColor="#B92914" />
          <stop offset="100%" stopColor="#7C160B" />
        </linearGradient>
      </defs>

      <line x1="130" y1="8" x2="130" y2="54" stroke="#C88818" strokeWidth="3.5" />
      <circle cx="130" cy="18" r="5" fill="#F8D26A" stroke="#9C6A12" strokeWidth="1.5" />
      <circle cx="130" cy="30" r="7" fill="#E4A832" stroke="#9C6A12" strokeWidth="1.5" />
      <polygon points="120,52 130,36 140,52" fill="#E4A832" />

      {tiers.map((tier, idx) => {
        const cx = 130;
        const halfW = tier.w / 2;
        const roofSpan = halfW + 28;
        const bodyLeft = cx - halfW + 14;
        const bodyWidth = tier.w - 28;

        return (
          <g key={idx}>
            <rect
              x={bodyLeft}
              y={tier.y + 12}
              width={bodyWidth}
              height={tier.h}
              fill={`url(#timberRed-${side})`}
              stroke="#5A1008"
              strokeWidth="1.2"
            />
            <rect
              x={cx - bodyWidth * 0.24}
              y={tier.y + 18}
              width={bodyWidth * 0.48}
              height={tier.h - 10}
              rx="1.5"
              className="pagoda-window"
            />
            <line
              x1={bodyLeft + 10}
              y1={tier.y + 12}
              x2={bodyLeft + 10}
              y2={tier.y + 12 + tier.h}
              stroke="#D99B26"
              strokeWidth="1.8"
            />
            <line
              x1={bodyLeft + bodyWidth - 10}
              y1={tier.y + 12}
              x2={bodyLeft + bodyWidth - 10}
              y2={tier.y + 12 + tier.h}
              stroke="#D99B26"
              strokeWidth="1.8"
            />
            <polygon
              points={`${cx - roofSpan + 10},${tier.y + 12} ${cx - halfW + 6},${tier.y + 12} ${cx - halfW + 14},${tier.y + 22}`}
              fill="#2D7C75"
            />
            <polygon
              points={`${cx + roofSpan - 10},${tier.y + 12} ${cx + halfW - 6},${tier.y + 12} ${cx + halfW - 14},${tier.y + 22}`}
              fill="#2D7C75"
            />
            <path
              d={`M ${cx - roofSpan} ${tier.y + 4}
                  Q ${cx - halfW * 0.6} ${tier.y + 14}, ${cx} ${tier.y - 16}
                  Q ${cx + halfW * 0.6} ${tier.y + 14}, ${cx + roofSpan} ${tier.y + 4}
                  Q ${cx + halfW * 0.72} ${tier.y + 17}, ${cx} ${tier.y + 14}
                  Q ${cx - halfW * 0.72} ${tier.y + 17}, ${cx - roofSpan} ${tier.y + 4} Z`}
              fill={`url(#roofGold-${side})`}
              stroke="#A36912"
              strokeWidth="1.3"
            />
            <circle cx={cx - roofSpan + 2} cy={tier.y + 3} r="2.5" fill="#F8D26A" />
            <circle cx={cx + roofSpan - 2} cy={tier.y + 3} r="2.5" fill="#F8D26A" />
          </g>
        );
      })}

      <rect
        x="104"
        y="94"
        width="52"
        height="18"
        rx="2"
        fill="#2A1310"
        stroke="#F8D26A"
        strokeWidth="1.4"
      />
      <text
        x="130"
        y="106.5"
        textAnchor="middle"
        fill="#F8D26A"
        fontSize="8"
        fontWeight="700"
        fontFamily="serif"
      >
        GENESIS
      </text>

      <rect
        x="24"
        y="394"
        width="212"
        height="16"
        rx="2"
        fill="#A82112"
        stroke="#E4A832"
        strokeWidth="1.5"
      />
      <rect
        x="12"
        y="410"
        width="236"
        height="22"
        rx="2"
        fill="#7C160B"
        stroke="#D99B26"
        strokeWidth="1.5"
      />
    </svg>
  );
};

/** Lush Botanical Plum Blossom Bough inspired by Reference Image 2 */
const BlossomBranch: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    viewBox="0 0 340 210"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`blossom-svg blossom-${side}`}
    aria-hidden="true"
  >
    <path
      d="M-14 26 C 64 48, 128 66, 206 106 C 242 124, 282 134, 314 140"
      stroke="#4A251D"
      strokeWidth="9.5"
      strokeLinecap="round"
    />
    <path
      d="M 88 54 C 128 24, 174 16, 214 28"
      stroke="#4A251D"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
    <path
      d="M 142 78 C 154 122, 138 156, 114 180"
      stroke="#4A251D"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <path
      d="M 232 118 C 254 88, 284 74, 316 74"
      stroke="#4A251D"
      strokeWidth="3.8"
      strokeLinecap="round"
    />

    {[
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
    ].map((b, i) => (
      <g key={i} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
        <circle cx="0" cy="-7" r="6" fill="#E56D61" />
        <circle cx="6.8" cy="-2" r="6" fill="#F4ACA2" />
        <circle cx="4.2" cy="6.2" r="6" fill="#E56D61" />
        <circle cx="-4.2" cy="6.2" r="6" fill="#F4ACA2" />
        <circle cx="-6.8" cy="-2" r="6" fill="#E56D61" />
        <circle cx="0" cy="0" r="3.2" fill="#F8D26A" />
      </g>
    ))}
  </svg>
);

const MoonBridgeAndClouds: React.FC = () => (
  <svg
    viewBox="0 0 900 180"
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

    <path
      d="M 150 152 L 315 110 L 450 62 L 585 110 L 750 152"
      stroke="#DFC79F"
      strokeWidth="4"
      fill="none"
    />
    <path
      d="M 150 124 L 315 84 L 450 38 L 585 84 L 750 124"
      stroke="#C69D57"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
    {[175, 210, 245, 280, 315, 355, 395, 450, 505, 545, 585, 620, 655, 690, 725].map(
      (x) => {
        const dist = Math.abs(450 - x);
        const topY = dist < 135 ? 38 + (dist / 135) * 46 : 84 + ((dist - 135) / 165) * 40;
        return (
          <line
            key={x}
            x1={x}
            y1={topY}
            x2={x}
            y2={topY + 26}
            stroke="#D6B57B"
            strokeWidth="3.2"
          />
        );
      }
    )}

    <path
      d="M 210 180 L 210 146 L 450 64 L 690 146 L 690 180 L 586 180 A 136 108 0 0 0 314 180 Z"
      fill="#8F180D"
      stroke="#E4A832"
      strokeWidth="2.5"
    />
    <path
      d="M 326 180 A 124 96 0 0 1 574 180"
      stroke="#F2CB79"
      strokeWidth="4"
      fill="none"
    />

    <g>
      <path
        d="M 40 180 C 40 148, 86 138, 120 152 C 138 128, 198 122, 224 148 C 254 136, 304 150, 308 180 Z"
        fill="url(#cloudGrad)"
        stroke="#E4B568"
        strokeWidth="2"
      />
      <path
        d="M 118 164 C 134 150, 168 150, 184 164"
        stroke="#E4B568"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>

    <g>
      <path
        d="M 860 180 C 860 148, 814 138, 780 152 C 762 128, 702 122, 676 148 C 646 136, 596 150, 592 180 Z"
        fill="url(#cloudGrad)"
        stroke="#E4B568"
        strokeWidth="2"
      />
      <path
        d="M 782 164 C 766 150, 732 150, 716 164"
        stroke="#E4B568"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

export const PagodaScenery: React.FC = () => {
  return (
    <div className="pagoda-stage-3d" aria-hidden="true">
      <div className="scenery-plane plane-blossom-left">
        <BlossomBranch side="left" />
      </div>
      <div className="scenery-plane plane-blossom-right">
        <BlossomBranch side="right" />
      </div>

      <div className="scenery-plane plane-pagoda-left">
        <PagodaTower side="left" />
      </div>
      <div className="scenery-plane plane-pagoda-right">
        <PagodaTower side="right" />
      </div>

      <div className="scenery-plane plane-bridge">
        <MoonBridgeAndClouds />
      </div>
    </div>
  );
};
