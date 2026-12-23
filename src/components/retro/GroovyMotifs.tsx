import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import './GroovyMotifs.css';

export type MotifTone = 'orange' | 'orange-red' | 'pink' | 'yellow' | 'periwinkle' | 'sky' | 'cream';

const TONE_HEX: Record<MotifTone, string> = {
  orange: '#F36A0B',
  'orange-red': '#F0440D',
  pink: '#F47C91',
  yellow: '#F7D77A',
  periwinkle: '#8586B5',
  sky: '#65BCEB',
  cream: '#FFF0C5',
};

/** Classic 1970s plump 6-petal daisy flower sticker */
export const GroovyFlower: React.FC<{
  petalTone?: MotifTone;
  centerTone?: MotifTone;
  size?: number;
  className?: string;
  spin?: boolean;
}> = ({ petalTone = 'pink', centerTone = 'yellow', size = 76, className = '', spin = true }) => (
  <svg
    className={`groovy-flower ${spin ? 'is-spinning' : ''} ${className}`.trim()}
    width={size}
    height={size}
    viewBox="0 0 100 100"
    aria-hidden="true"
  >
    <g transform="translate(3, 3)" fill="#090909" opacity="0.9">
      <g className="groovy-flower-rotor">
        <circle cx="50" cy="23" r="19" />
        <circle cx="73.4" cy="36.5" r="19" />
        <circle cx="73.4" cy="63.5" r="19" />
        <circle cx="50" cy="77" r="19" />
        <circle cx="26.6" cy="63.5" r="19" />
        <circle cx="26.6" cy="36.5" r="19" />
      </g>
    </g>
    <g className="groovy-flower-rotor">
      <g fill={TONE_HEX[petalTone]} stroke="#090909" strokeWidth="3.5">
        <circle cx="50" cy="23" r="19" />
        <circle cx="73.4" cy="36.5" r="19" />
        <circle cx="73.4" cy="63.5" r="19" />
        <circle cx="50" cy="77" r="19" />
        <circle cx="26.6" cy="63.5" r="19" />
        <circle cx="26.6" cy="36.5" r="19" />
      </g>
      {/* Seamless interior petal fill */}
      <circle cx="50" cy="50" r="24" fill={TONE_HEX[petalTone]} />
      {/* Smiling stitched retro center */}
      <circle cx="50" cy="50" r="18" fill={TONE_HEX[centerTone]} stroke="#090909" strokeWidth="3.5" />
      <circle cx="44" cy="46.5" r="2.2" fill="#090909" />
      <circle cx="56" cy="46.5" r="2.2" fill="#090909" />
      <path
        d="M 42.5 53.5 Q 50 61 57.5 53.5"
        fill="none"
        stroke="#090909"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  </svg>
);

/** 4-point comic twinkle starburst sticker */
export const SparkleStar4: React.FC<{
  tone?: MotifTone;
  size?: number;
  className?: string;
}> = ({ tone = 'yellow', size = 44, className = '' }) => (
  <svg
    className={`groovy-sparkle ${className}`.trim()}
    width={size}
    height={size}
    viewBox="0 0 64 64"
    aria-hidden="true"
  >
    <path
      transform="translate(3, 3)"
      fill="#090909"
      d="M32 4 Q35 27 60 32 Q35 37 32 60 Q29 37 4 32 Q29 27 32 4 Z"
    />
    <path
      fill={TONE_HEX[tone]}
      stroke="#090909"
      strokeWidth="3.2"
      strokeLinejoin="round"
      d="M32 4 Q35 27 60 32 Q35 37 32 60 Q29 37 4 32 Q29 27 32 4 Z"
    />
  </svg>
);

/** Concentric 1970s groovy rainbow arc */
export const RetroRainbowArc: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`groovy-rainbow-arc ${className}`.trim()}
    viewBox="0 0 260 140"
    aria-hidden="true"
  >
    <path d="M 16 132 A 114 114 0 0 1 244 132" fill="none" stroke="#090909" strokeWidth="26" strokeLinecap="round" />
    <path d="M 16 132 A 114 114 0 0 1 244 132" fill="none" stroke="#F0440D" strokeWidth="19" strokeLinecap="round" />
    <path d="M 38 132 A 92 92 0 0 1 222 132" fill="none" stroke="#090909" strokeWidth="24" strokeLinecap="round" />
    <path d="M 38 132 A 92 92 0 0 1 222 132" fill="none" stroke="#F7D77A" strokeWidth="17" strokeLinecap="round" />
    <path d="M 60 132 A 70 70 0 0 1 200 132" fill="none" stroke="#090909" strokeWidth="24" strokeLinecap="round" />
    <path d="M 60 132 A 70 70 0 0 1 200 132" fill="none" stroke="#F47C91" strokeWidth="17" strokeLinecap="round" />
    <path d="M 82 132 A 48 48 0 0 1 178 132" fill="none" stroke="#090909" strokeWidth="22" strokeLinecap="round" />
    <path d="M 82 132 A 48 48 0 0 1 178 132" fill="none" stroke="#65BCEB" strokeWidth="15" strokeLinecap="round" />
    <path d="M 104 132 A 26 26 0 0 1 156 132" fill="#FFF0C5" stroke="#090909" strokeWidth="3.5" />
  </svg>
);

/** Vintage checkered tape ribbon bar */
export const CheckeredTape: React.FC<{
  tone?: 'cream' | 'yellow' | 'pink';
  className?: string;
}> = ({ tone = 'cream', className = '' }) => (
  <div className={`groovy-check-tape is-${tone} ${className}`.trim()} aria-hidden="true" />
);

/** Rotating circular festival seal stamp */
export const SpinningStamp: React.FC<{
  text?: string;
  centerLabel?: string;
  centerSublabel?: string;
  tone?: MotifTone;
  size?: number;
  idSuffix: string;
  className?: string;
}> = ({
  text = 'GENESIS 3.0 • 29–30 JAN 2027 • 24H • ',
  centerLabel = '3.0',
  centerSublabel,
  tone = 'yellow',
  size = 116,
  idSuffix,
  className = '',
}) => {
  const pathId = `stamp-ring-${idSuffix}`;
  return (
    <div
      className={`groovy-stamp ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 140 140" className="groovy-stamp-svg">
        <circle cx="72" cy="72" r="62" fill="#090909" />
        <circle cx="70" cy="70" r="62" fill={TONE_HEX[tone]} stroke="#090909" strokeWidth="4" />
        <circle cx="70" cy="70" r="42" fill="#FFF0C5" stroke="#090909" strokeWidth="3" strokeDasharray="7 6" />
        <defs>
          <path
            id={pathId}
            d="M 70, 70 m -49.5, 0 a 49.5,49.5 0 1,1 99,0 a 49.5,49.5 0 1,1 -99,0"
          />
        </defs>
        <g className="groovy-stamp-ring-spin">
          <text
            fill="#090909"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="800"
            fontSize="9"
            letterSpacing="0"
          >
            <textPath href={`#${pathId}`} startOffset="0%" textLength="311" lengthAdjust="spacing">
              {`${text.trimEnd()}\u00A0`}
            </textPath>
          </text>
        </g>
        {centerSublabel ? (
          <>
            <text
              x="70"
              y="68"
              textAnchor="middle"
              fontFamily="Fraunces, Georgia, serif"
              fontWeight="900"
              fontSize={centerLabel.length >= 5 ? 21 : 27}
              fill="#65BCEB"
              stroke="#090909"
              strokeWidth="3.2"
              paintOrder="stroke fill"
            >
              {centerLabel}
            </text>
            <text
              x="70"
              y="88"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="800"
              fontSize="15"
              letterSpacing="1.2"
              fill="#090909"
            >
              {centerSublabel}
            </text>
          </>
        ) : (
          <text
            x="70"
            y="78"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontWeight="900"
            fontSize="26"
            fill="#65BCEB"
            stroke="#090909"
            strokeWidth="3.2"
            paintOrder="stroke fill"
          >
            {centerLabel}
          </text>
        )}
      </svg>
    </div>
  );
};

/** Interactive 1970s Vinyl LP Disc (click toggles turbo spin: silent, zero audio!) */
export const VinylDisc: React.FC<{
  label?: string;
  sublabel?: string;
  labelTone?: MotifTone;
  size?: number;
  className?: string;
}> = ({
  label = 'GENESIS',
  sublabel = 'SIDE A · 3.0',
  labelTone = 'orange-red',
  size = 112,
  className = '',
}) => {
  const [turbo, setTurbo] = useState(false);

  return (
    <button
      type="button"
      className={`groovy-vinyl ${turbo ? 'is-turbo' : ''} ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-pressed={turbo}
      aria-label={turbo ? 'Slow down vinyl record spin' : 'Spin vinyl record faster'}
      title={turbo ? 'Groove speed: 45 RPM (click for 33)' : 'Groove speed: 33 RPM (click for 45)'}
      onClick={() => setTurbo((t) => !t)}
    >
      <svg viewBox="0 0 120 120" className="groovy-vinyl-svg" aria-hidden="true">
        <circle cx="62" cy="62" r="54" fill="#090909" opacity="0.9" />
        <circle cx="60" cy="60" r="54" fill="#181514" stroke="#090909" strokeWidth="3" />
        <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,240,197,0.16)" strokeWidth="1.4" />
        <circle cx="60" cy="60" r="39" fill="none" stroke="rgba(255,240,197,0.12)" strokeWidth="1.4" />
        <circle cx="60" cy="60" r="32" fill="none" stroke="rgba(255,240,197,0.18)" strokeWidth="1.4" />
        {/* Warm specular groove glint */}
        <path d="M 24 38 A 42 42 0 0 1 46 21" fill="none" stroke="rgba(255,240,197,0.38)" strokeWidth="4" strokeLinecap="round" />
        <path d="M 96 82 A 42 42 0 0 1 74 99" fill="none" stroke="rgba(255,240,197,0.28)" strokeWidth="3.5" strokeLinecap="round" />
        {/* Centre sticker label */}
        <circle cx="60" cy="60" r="24" fill={TONE_HEX[labelTone]} stroke="#090909" strokeWidth="2.8" />
        <text
          x="60"
          y="55"
          textAnchor="middle"
          fontFamily="Fraunces, Georgia, serif"
          fontWeight="900"
          fontSize="7.4"
          fill="#FFF0C5"
        >
          {label}
        </text>
        <text
          x="60"
          y="71"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="4.6"
          fill="#090909"
        >
          {sublabel}
        </text>
        <circle cx="60" cy="60" r="4.5" fill="#FFF0C5" stroke="#090909" strokeWidth="2" />
      </svg>
    </button>
  );
};

/** Infinite kinetic festival ticker marquee */
export const GroovyMarquee: React.FC<{
  items: string[];
  tone?: 'yellow' | 'pink' | 'sky' | 'orange';
  reverse?: boolean;
  tilt?: number;
  className?: string;
}> = ({ items, tone = 'yellow', reverse = false, tilt = 0, className = '' }) => {
  const repeated = [...items, ...items, ...items];
  return (
    <div
      className={`groovy-marquee-wrap is-${tone} ${reverse ? 'is-reverse' : ''} ${className}`.trim()}
      style={tilt ? ({ ['--marquee-tilt' as string]: `${tilt}deg` } as React.CSSProperties) : undefined}
      aria-hidden="true"
    >
      <div className="groovy-marquee-track">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="groovy-marquee-item">
            <span className="groovy-marquee-text">{label}</span>
            <SparkleStar4 tone={tone === 'yellow' ? 'pink' : 'yellow'} size={22} />
          </span>
        ))}
      </div>
    </div>
  );
};

/** Retro Back-to-Top sticker button */
export const BackToTopSticker: React.FC = () => (
  <button
    type="button"
    className="groovy-top-btn"
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    aria-label="Scroll back to top"
    title="Back to top"
  >
    <ArrowUp size={20} strokeWidth={3} aria-hidden="true" />
    <span>TOP</span>
  </button>
);

/** Ultra-thin multi-colour scroll progress bar tucked at viewport top */
export const ScrollProgressRibbon: React.FC = () => (
  <div className="groovy-scroll-ribbon" aria-hidden="true">
    <div className="groovy-scroll-ribbon-fill" />
  </div>
);
