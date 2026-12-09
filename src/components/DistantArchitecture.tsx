import React from 'react';

/** 1. Lit Courtyard Hall matching Foreground Pagoda Gold & Crimson Palette */
const CourtyardHallSvg: React.FC = () => (
  <svg viewBox="0 0 120 82" fill="none" xmlns="http://www.w3.org/2000/svg" className="distant-house-svg" aria-hidden="true">
    <defs>
      <linearGradient id="dhRoofGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FCE18B" />
        <stop offset="55%" stopColor="#DF9F2B" />
        <stop offset="100%" stopColor="#9E6210" />
      </linearGradient>
      <linearGradient id="dhWallRed" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#6D1209" />
        <stop offset="35%" stopColor="#B42414" />
        <stop offset="65%" stopColor="#C42818" />
        <stop offset="100%" stopColor="#661008" />
      </linearGradient>
      <linearGradient id="dhGlowAmber" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFE8A3" />
        <stop offset="100%" stopColor="#FFA233" />
      </linearGradient>
    </defs>

    {/* Subtle ground grounding */}
    <ellipse cx="60" cy="79" rx="54" ry="3.2" fill="rgba(18, 6, 5, 0.72)" />

    {/* Stepped crimson & dark terrace */}
    <path d="M 10 75 L 110 75 L 113 79 L 7 79 Z" fill="#2A100D" stroke="#DF9F2B" strokeWidth="1" />
    <path d="M 15 70 L 105 70 L 108 75 L 12 75 Z" fill="#9F1E10" stroke="#F8D26A" strokeOpacity="0.65" strokeWidth="1" />

    {/* Crimson courtyard hall body + jade under-eave soffits */}
    <rect x="20" y="40" width="80" height="30" fill="url(#dhWallRed)" stroke="rgba(248, 210, 106, 0.65)" strokeWidth="1.1" />
    <path d="M 18 40 L 29 40 L 21 47 Z" fill="#266E67" />
    <path d="M 102 40 L 91 40 L 99 47 Z" fill="#266E67" />

    {/* Lit lattice windows & glowing arched central doorway */}
    <g className="pagoda-window">
      <rect x="27" y="48" width="15" height="13" rx="1" fill="url(#dhGlowAmber)" stroke="#FCE18B" strokeWidth="0.9" />
      <rect x="78" y="48" width="15" height="13" rx="1" fill="url(#dhGlowAmber)" stroke="#FCE18B" strokeWidth="0.9" />
      <path d="M 52 70 L 52 54 Q 60 45, 68 54 L 68 70 Z" fill="url(#dhGlowAmber)" stroke="#FCE18B" strokeWidth="1" />
    </g>

    {/* Subtle window mullions */}
    <line x1="34.5" y1="48" x2="34.5" y2="61" stroke="#8C180E" strokeWidth="0.9" />
    <line x1="27" y1="54.5" x2="42" y2="54.5" stroke="#8C180E" strokeWidth="0.9" />
    <line x1="85.5" y1="48" x2="85.5" y2="61" stroke="#8C180E" strokeWidth="0.9" />
    <line x1="78" y1="54.5" x2="93" y2="54.5" stroke="#8C180E" strokeWidth="0.9" />

    {/* Gold timber pillars */}
    {[22, 46, 74, 98].map((px) => (
      <line key={px} x1={px} y1="40" x2={px} y2="70" stroke="#DF9F2B" strokeWidth="1.5" />
    ))}

    {/* Sweeping illuminated gold roof + chiwen ridge finials */}
    <path
      d="M 4 40 C 20 37, 31 27, 37 17 L 83 17 C 89 27, 100 37, 116 40 C 98 43, 22 43, 4 40 Z"
      fill="url(#dhRoofGold)"
      stroke="#FCE18B"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path d="M 35 17 L 35 11 Q 38 10, 39 15 L 81 15 Q 82 10, 85 11 L 85 17 Z" fill="#FCE18B" stroke="#9E6210" strokeWidth="0.8" />
    <line x1="11" y1="41" x2="11" y2="45" stroke="#DF9F2B" strokeWidth="0.8" />
    <circle cx="11" cy="46" r="1.4" fill="#FCE18B" />
    <line x1="109" y1="41" x2="109" y2="45" stroke="#DF9F2B" strokeWidth="0.8" />
    <circle cx="109" cy="46" r="1.4" fill="#FCE18B" />
  </svg>
);

/** 2. Lit Octagonal Double-Eave Pavilion */
const OctagonalPavilionSvg: React.FC = () => (
  <svg viewBox="0 0 90 112" fill="none" xmlns="http://www.w3.org/2000/svg" className="distant-house-svg" aria-hidden="true">
    <ellipse cx="45" cy="109" rx="34" ry="2.8" fill="rgba(18, 6, 5, 0.72)" />
    <path d="M 16 104 L 74 104 L 77 108 L 13 108 Z" fill="#2A100D" stroke="#DF9F2B" strokeWidth="0.95" />
    <path d="M 21 99 L 69 99 L 72 104 L 18 104 Z" fill="#9F1E10" stroke="#F8D26A" strokeOpacity="0.65" strokeWidth="0.95" />

    {/* Tall crimson colonnade with glowing inner lantern sanctuary */}
    <rect x="26" y="61" width="38" height="38" fill="#8D1910" />
    <path d="M 36 99 L 36 69 Q 45 62, 54 69 L 54 99 Z" fill="#FFB854" className="pagoda-window" />
    {[26, 35, 55, 64].map((x) => (
      <rect key={x} x={x - 1.5} y="61" width="3" height="38" fill="#B42414" stroke="#F8D26A" strokeOpacity="0.7" strokeWidth="0.75" />
    ))}

    {/* Broad upturned golden eaves + jade soffits */}
    <path
      d="M 6 58 C 22 57, 34 50, 45 41 C 56 50, 68 57, 84 58 C 66 63, 24 63, 6 58 Z"
      fill="url(#dhRoofGold)"
      stroke="#FCE18B"
      strokeWidth="1.05"
      strokeLinejoin="round"
    />
    <path d="M 16 59 L 25 63 L 25 60 Z" fill="#266E67" />
    <path d="M 74 59 L 65 63 L 65 60 Z" fill="#266E67" />

    {/* Upper illuminated frieze */}
    <rect x="33" y="42" width="24" height="8" fill="#B42414" stroke="#F8D26A" strokeOpacity="0.7" strokeWidth="0.85" />
    <rect x="38" y="44" width="14" height="4" fill="#FFB854" className="pagoda-window" />

    {/* Peaked octagonal roof & gold spire */}
    <path
      d="M 19 41 C 30 38, 39 28, 45 19 C 51 28, 60 38, 71 41 C 56 44, 34 44, 19 41 Z"
      fill="url(#dhRoofGold)"
      stroke="#FCE18B"
      strokeWidth="1.05"
      strokeLinejoin="round"
    />
    <line x1="45" y1="6" x2="45" y2="20" stroke="#FCE18B" strokeWidth="1.7" strokeLinecap="round" />
    <line x1="40" y1="11" x2="50" y2="11" stroke="#DF9F2B" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="45" cy="15.5" r="2.2" fill="#FCE18B" />
  </svg>
);

/** 3. Lit Two-Tier Teahouse with Upper Balcony */
const TeahouseSvg: React.FC = () => (
  <svg viewBox="0 0 96 106" fill="none" xmlns="http://www.w3.org/2000/svg" className="distant-house-svg" aria-hidden="true">
    <ellipse cx="48" cy="103" rx="38" ry="3" fill="rgba(18, 6, 5, 0.72)" />
    <path d="M 15 98 L 81 98 L 84 102 L 12 102 Z" fill="#2A100D" stroke="#DF9F2B" strokeWidth="0.95" />
    <path d="M 21 93 L 75 93 L 78 98 L 18 98 Z" fill="#9F1E10" stroke="#F8D26A" strokeOpacity="0.65" strokeWidth="0.95" />

    {/* Ground floor + bright open teahouse archway */}
    <rect x="24" y="60" width="48" height="33" fill="url(#dhWallRed)" stroke="rgba(248, 210, 106, 0.68)" strokeWidth="1.05" />
    <path d="M 35 93 L 35 72 Q 48 64, 61 72 L 61 93 Z" fill="url(#dhGlowAmber)" className="pagoda-window" stroke="#FCE18B" strokeWidth="0.95" />
    <path d="M 20 60 L 28 60 L 24 66 Z" fill="#266E67" />
    <path d="M 76 60 L 68 60 L 72 66 Z" fill="#266E67" />

    {/* Lower upturned gold eave */}
    <path
      d="M 11 58 C 25 57, 36 49, 48 41 C 60 49, 71 57, 85 58 C 68 62, 28 62, 11 58 Z"
      fill="url(#dhRoofGold)"
      stroke="#FCE18B"
      strokeWidth="1.05"
    />

    {/* Upper tier illuminated shoji screen & balcony railing */}
    <rect x="33" y="29" width="30" height="19" fill="url(#dhWallRed)" stroke="rgba(248, 210, 106, 0.65)" strokeWidth="0.95" />
    <rect x="37" y="32" width="22" height="10" fill="url(#dhGlowAmber)" className="pagoda-window" stroke="#FCE18B" strokeWidth="0.75" />
    <line x1="48" y1="32" x2="48" y2="42" stroke="#8C180E" strokeWidth="0.9" />
    <rect x="30" y="42" width="36" height="5" fill="none" stroke="#F8D26A" strokeWidth="1.1" />
    {[36, 42, 48, 54, 60].map((rx) => (
      <line key={rx} x1={rx} y1="42" x2={rx} y2="47" stroke="#DF9F2B" strokeWidth="1" />
    ))}

    {/* Upper peaked gold roof & finial */}
    <path
      d="M 20 28 C 31 26, 41 19, 48 13 C 55 19, 65 26, 76 28 C 61 31, 35 31, 20 28 Z"
      fill="url(#dhRoofGold)"
      stroke="#FCE18B"
      strokeWidth="1.05"
    />
    <line x1="48" y1="3" x2="48" y2="14" stroke="#FCE18B" strokeWidth="1.6" strokeLinecap="round" />
    <line x1="44" y1="7" x2="52" y2="7" stroke="#DF9F2B" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/** 4. Lit Three-Tier Inn with Glowing Windows & Hanging Lantern Signboard */
const InnTowerSvg: React.FC = () => (
  <svg viewBox="0 0 104 114" fill="none" xmlns="http://www.w3.org/2000/svg" className="distant-house-svg" aria-hidden="true">
    <ellipse cx="52" cy="111" rx="42" ry="3" fill="rgba(18, 6, 5, 0.72)" />
    <path d="M 14 106 L 90 106 L 93 110 L 11 110 Z" fill="#2A100D" stroke="#DF9F2B" strokeWidth="0.95" />
    <path d="M 19 100 L 85 100 L 88 106 L 16 106 Z" fill="#9F1E10" stroke="#F8D26A" strokeOpacity="0.65" strokeWidth="0.95" />

    {/* Tier 1 ground hall + luminous doorway & warm hanging lantern */}
    <rect x="24" y="73" width="56" height="27" fill="url(#dhWallRed)" stroke="rgba(248, 210, 106, 0.68)" strokeWidth="1" />
    <path d="M 39 100 L 39 80 Q 52 74, 65 80 L 65 100 Z" fill="url(#dhGlowAmber)" className="pagoda-window" stroke="#FCE18B" strokeWidth="0.95" />
    <rect x="19" y="77" width="4.5" height="7.5" rx="1" fill="#FFB24A" className="pagoda-window" stroke="#FCE18B" strokeWidth="0.7" />

    {/* Tier 2 & 3 glowing windows */}
    <rect x="30" y="51" width="44" height="20" fill="url(#dhWallRed)" stroke="rgba(248, 210, 106, 0.65)" strokeWidth="0.95" />
    <g className="pagoda-window">
      {[35, 44, 54, 63].map((wx) => (
        <rect key={wx} x={wx} y="56" width="5" height="9" rx="2.5" fill="url(#dhGlowAmber)" />
      ))}
    </g>

    <rect x="36" y="31" width="32" height="17" fill="url(#dhWallRed)" stroke="rgba(248, 210, 106, 0.65)" strokeWidth="0.95" />
    <g className="pagoda-window">
      {[41, 49.5, 58].map((wx) => (
        <rect key={wx} x={wx} y="35" width="5" height="9" rx="2.5" fill="url(#dhGlowAmber)" />
      ))}
    </g>

    {/* Three cascading bright gold roofs */}
    <path d="M 12 73 C 27 72, 39 65, 52 59 C 65 65, 77 72, 92 73 C 74 76, 30 76, 12 73 Z" fill="url(#dhRoofGold)" stroke="#FCE18B" strokeWidth="1" />
    <path d="M 18 51 C 31 50, 41 44, 52 38 C 63 44, 73 50, 86 51 C 70 54, 34 54, 18 51 Z" fill="url(#dhRoofGold)" stroke="#FCE18B" strokeWidth="1" />
    <path d="M 24 31 C 35 30, 44 23, 52 17 C 60 23, 69 30, 80 31 C 66 34, 38 34, 24 31 Z" fill="url(#dhRoofGold)" stroke="#FCE18B" strokeWidth="1" />

    <line x1="52" y1="6" x2="52" y2="18" stroke="#FCE18B" strokeWidth="1.6" strokeLinecap="round" />
    <polygon points="48,14 56,14 52,10" fill="#FCE18B" />
  </svg>
);

/** Mid-distance traditional architecture flanking the Moon Bridge courtyard */
export const DistantArchitecture: React.FC = () => (
  <div className="plane-distant-village" aria-hidden="true">
    <div className="distant-house distant-pavilion">
      <OctagonalPavilionSvg />
    </div>
    <div className="distant-house distant-courtyard">
      <CourtyardHallSvg />
    </div>
    <div className="distant-house distant-teahouse">
      <TeahouseSvg />
    </div>
    <div className="distant-house distant-inn">
      <InnTowerSvg />
    </div>
  </div>
);
