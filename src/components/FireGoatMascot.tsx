import React from 'react';

interface FireGoatMascotProps {
  className?: string;
  nightShift?: boolean;
}

/**
 * Geometric Cybernetic Fire Goat Mascot holding an illuminated terminal laptop
 * and wearing studio headphones with crimson LED rings.
 */
export const FireGoatMascot: React.FC<FireGoatMascotProps> = ({
  className = '',
  nightShift = false,
}) => {
  return (
    <svg
      viewBox="0 0 420 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Geometric cybernetic Fire Goat mascot wearing headphones and holding a laptop"
    >
      <defs>
        <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5D383" />
          <stop offset="50%" stopColor="#D9A74A" />
          <stop offset="100%" stopColor="#946822" />
        </linearGradient>

        <linearGradient id="vermilionFacet" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E03428" />
          <stop offset="55%" stopColor="#B82118" />
          <stop offset="100%" stopColor="#75120D" />
        </linearGradient>

        <linearGradient id="obsidianArmor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#261C1D" />
          <stop offset="100%" stopColor="#120C0D" />
        </linearGradient>

        <linearGradient id="screenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFB547" />
          <stop offset="100%" stopColor="#FF5238" />
        </linearGradient>

        <radialGradient id="amberAura" cx="50%" cy="52%" r="48%">
          <stop
            offset="0%"
            stopColor={nightShift ? '#FF2E4C' : '#FF9E2C'}
            stopOpacity={nightShift ? '0.32' : '0.24'}
          />
          <stop offset="65%" stopColor="#C4251C" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0D090A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient halo behind mascot */}
      <circle cx="210" cy="220" r="195" fill="url(#amberAura)" />

      {/* Geometric cyber-seal ring behind head */}
      <polygon
        points="210,30 342,106 342,258 210,334 78,258 78,106"
        stroke="url(#goldLeaf)"
        strokeWidth="1.2"
        strokeOpacity="0.38"
        fill="none"
      />
      <polygon
        points="210,48 326,115 326,249 210,316 94,249 94,115"
        stroke="#FF2E4C"
        strokeWidth="1"
        strokeOpacity="0.28"
        strokeDasharray="6 6"
        fill="none"
      />

      {/* Swept Geometric Cyber-Horns (Left & Right) */}
      {/* Left Horn */}
      <path
        d="M156 128 L114 96 L92 52 L118 32 L144 58 L168 108 Z"
        fill="url(#goldLeaf)"
        stroke="#181010"
        strokeWidth="2"
      />
      {/* Horn circuit ridges */}
      <path d="M108 62 L134 74" stroke="#181010" strokeWidth="2" />
      <path d="M122 86 L150 96" stroke="#181010" strokeWidth="2" />
      <circle cx="118" cy="48" r="3.5" fill="#FF2E4C" />

      {/* Right Horn */}
      <path
        d="M264 128 L306 96 L328 52 L302 32 L276 58 L252 108 Z"
        fill="url(#goldLeaf)"
        stroke="#181010"
        strokeWidth="2"
      />
      <path d="M312 62 L286 74" stroke="#181010" strokeWidth="2" />
      <path d="M298 86 L270 96" stroke="#181010" strokeWidth="2" />
      <circle cx="302" cy="48" r="3.5" fill="#FF2E4C" />

      {/* Studio Headphone Band */}
      <path
        d="M122 182 C122 106, 298 106, 298 182"
        stroke="#2C2021"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M122 182 C122 106, 298 106, 298 182"
        stroke="url(#goldLeaf)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Goat Ears (angled behind earcups) */}
      <polygon
        points="132,162 84,152 108,186"
        fill="url(#vermilionFacet)"
        stroke="url(#goldLeaf)"
        strokeWidth="1.5"
      />
      <polygon
        points="288,162 336,152 312,186"
        fill="url(#vermilionFacet)"
        stroke="url(#goldLeaf)"
        strokeWidth="1.5"
      />

      {/* Torso / Cyber-Haori Jacket */}
      <polygon
        points="116,356 138,266 210,248 282,266 304,356"
        fill="url(#obsidianArmor)"
        stroke="url(#goldLeaf)"
        strokeWidth="2"
      />
      {/* Vermilion Lapel Trim */}
      <polygon
        points="162,258 210,322 258,258 242,252 210,294 178,252"
        fill="url(#vermilionFacet)"
      />
      {/* Gold Collar Clasp */}
      <polygon
        points="210,294 222,308 210,322 198,308"
        fill="url(#goldLeaf)"
      />

      {/* Head Base — Faceted Geometric Goat Skull / Mask */}
      <polygon
        points="150,146 210,124 270,146 280,202 246,252 210,268 174,252 140,202"
        fill="url(#obsidianArmor)"
        stroke="url(#goldLeaf)"
        strokeWidth="2"
      />
      {/* Forehead Vermilion Flame Crest */}
      <polygon
        points="210,118 228,150 210,174 192,150"
        fill="url(#vermilionFacet)"
        stroke="url(#goldLeaf)"
        strokeWidth="1.5"
      />
      <polygon points="210,128 219,148 210,162 201,148" fill="#FF9E2C" />

      {/* Cheek Facets */}
      <polygon
        points="142,196 176,184 186,238 164,234"
        fill="#1E1415"
        stroke="#D9A74A"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <polygon
        points="278,196 244,184 234,238 256,234"
        fill="#1E1415"
        stroke="#D9A74A"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Cybernetic Visor / Eyes */}
      <polygon
        points="158,178 198,186 192,202 162,196"
        fill="#0A0708"
        stroke="url(#goldLeaf)"
        strokeWidth="1.5"
      />
      <polygon
        points="262,178 222,186 228,202 258,196"
        fill="#0A0708"
        stroke="url(#goldLeaf)"
        strokeWidth="1.5"
      />
      {/* Glowing Amber/Crimson LED Eye Slits */}
      <polygon
        points="166,184 192,189 189,196 168,192"
        fill={nightShift ? '#FF2E4C' : '#FF9E2C'}
      />
      <polygon
        points="254,184 228,189 231,196 252,192"
        fill={nightShift ? '#FF2E4C' : '#FF9E2C'}
      />

      {/* Geometric Snout & Goatee */}
      <polygon
        points="188,218 210,208 232,218 222,250 210,258 198,250"
        fill="url(#vermilionFacet)"
        stroke="url(#goldLeaf)"
        strokeWidth="1.5"
      />
      {/* Geometric Goat Beard / Flame Chin */}
      <polygon
        points="210,258 222,268 210,294 198,268"
        fill="url(#goldLeaf)"
      />
      <polygon points="210,264 216,272 210,285 204,272" fill="#FF9E2C" />

      {/* Studio Headphone Earcups (Left & Right) */}
      {/* Left Earcup */}
      <rect
        x="110"
        y="168"
        width="26"
        height="48"
        rx="8"
        fill="#1A1213"
        stroke="url(#goldLeaf)"
        strokeWidth="2"
      />
      <rect x="115" y="178" width="6" height="28" rx="3" fill="#FF2E4C" />
      {/* Right Earcup */}
      <rect
        x="284"
        y="168"
        width="26"
        height="48"
        rx="8"
        fill="#1A1213"
        stroke="url(#goldLeaf)"
        strokeWidth="2"
      />
      <rect x="299" y="178" width="6" height="28" rx="3" fill="#FF2E4C" />

      {/* Open Terminal Laptop held in front */}
      {/* Laptop Screen Back */}
      <polygon
        points="126,310 294,310 282,402 138,402"
        fill="#191112"
        stroke="url(#goldLeaf)"
        strokeWidth="2.2"
      />
      {/* Screen Inner Glow */}
      <polygon
        points="136,318 284,318 274,394 146,394"
        fill="#0D0809"
        stroke="#FF9E2C"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      {/* Minimal Terminal Code Lines on Laptop */}
      <rect x="156" y="330" width="52" height="4" rx="2" fill="url(#screenGlow)" />
      <rect x="156" y="341" width="96" height="3.5" rx="1.75" fill="#F5ECE0" fillOpacity="0.65" />
      <rect x="156" y="351" width="76" height="3.5" rx="1.75" fill="#D9A74A" fillOpacity="0.85" />
      <rect x="156" y="361" width="104" height="3.5" rx="1.75" fill="#FF2E4C" fillOpacity="0.8" />
      <rect x="156" y="374" width="32" height="5" rx="2" fill="#FF9E2C" />

      {/* Laptop Center Emblem (Tiny Fire Goat Node) */}
      <polygon
        points="210,334 222,344 210,354 198,344"
        fill="none"
        stroke="url(#goldLeaf)"
        strokeWidth="1.5"
      />
      <circle cx="210" cy="344" r="2.5" fill="#FF9E2C" />

      {/* Cybernetic Paws/Hands gripping Laptop Sides */}
      <polygon
        points="110,336 134,328 142,356 116,364"
        fill="url(#obsidianArmor)"
        stroke="url(#goldLeaf)"
        strokeWidth="1.8"
      />
      <polygon
        points="310,336 286,328 278,356 304,364"
        fill="url(#obsidianArmor)"
        stroke="url(#goldLeaf)"
        strokeWidth="1.8"
      />

      {/* Laptop Base / Keyboard Deck */}
      <polygon
        points="114,402 306,402 318,416 102,416"
        fill="#24191A"
        stroke="url(#goldLeaf)"
        strokeWidth="2"
      />
      <line x1="184" y1="409" x2="236" y2="409" stroke="#FF2E4C" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

