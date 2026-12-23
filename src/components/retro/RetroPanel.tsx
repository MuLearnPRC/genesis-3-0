import React from 'react';
import './retro.css';

/**
 * Reusable stitched circular corner ornament from the official GENESIS 3.0
 * portrait poster: periwinkle outer ring with dark stitch dashes, orange-red
 * inner ring, warm cream center hole, crisp near-black outlines.
 */
export const CornerOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`retro-corner-ornament ${className}`.trim()}
    viewBox="0 0 88 88"
    aria-hidden="true"
  >
    {/* Dark drop offset */}
    <circle className="retro-corner-shadow" cx="46" cy="46" r="36" fill="#090909" opacity="0.92" />
    {/* Outer periwinkle body */}
    <circle className="retro-corner-outer" cx="44" cy="44" r="36" fill="#8586B5" stroke="#090909" strokeWidth="3.5" />
    {/* Short curved stitching dashes around outer ring */}
    <circle
      className="retro-corner-stitches"
      cx="44"
      cy="44"
      r="29"
      fill="none"
      stroke="#090909"
      strokeWidth="2.8"
      strokeDasharray="11 10"
      strokeLinecap="round"
    />
    {/* Inner orange-red ring */}
    <circle className="retro-corner-inner" cx="44" cy="44" r="21" fill="#F0440D" stroke="#090909" strokeWidth="3.2" />
    {/* Pale cream center disc */}
    <circle className="retro-corner-center" cx="44" cy="44" r="9.5" fill="#FFF0C5" stroke="#090909" strokeWidth="3" />
  </svg>
);

interface DashedFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

/** Thick rounded near-black dashed inner frame with clockwise marching dashes */
export const DashedFrame: React.FC<DashedFrameProps> = ({ className = '', children, ...rest }) => (
  <div className={`retro-dashed-frame ${className}`.trim()} {...rest}>
    <svg className="retro-dashed-svg" aria-hidden="true">
      <rect
        className="retro-dashed-rect"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="10 8"
      />
    </svg>
    {children}
  </div>
);

interface RetroPanelProps {
  tabText?: string;
  showOrnaments?: boolean;
  className?: string;
  innerClassName?: string;
  id?: string;
  children: React.ReactNode;
}

/**
 * Signature portrait-poster announcement panel:
 * - Warm cream (#FFF0C5) rounded rectangle interior
 * - Stacked layered offset frame (#8586B5 periwinkle, #F47C91 coral pink, #F0440D orange-red)
 * - Thick near-black (#090909) dashed inner inset border
 * - Optional raised "Heads Up!" tab protruding top-center
 * - Optional two stitched circular corner ornaments (top-right & bottom-left)
 */
export const RetroPanel: React.FC<RetroPanelProps> = ({
  tabText,
  showOrnaments = true,
  className = '',
  innerClassName = '',
  id,
  children,
}) => (
  <div id={id} className={`retro-panel-shell ${tabText ? 'has-tab' : ''} ${className}`.trim()}>
    {tabText && (
      <div className="retro-panel-tab" aria-hidden="true">
        <span>{tabText}</span>
      </div>
    )}

    {/* Stacked layered offset outer borders matching portrait poster */}
    <div className="retro-panel-layer retro-panel-orange" aria-hidden="true" />
    <div className="retro-panel-layer retro-panel-pink" aria-hidden="true" />
    <div className="retro-panel-layer retro-panel-periwinkle" aria-hidden="true" />

    <div className="retro-panel-surface">
      <DashedFrame className={innerClassName}>{children}</DashedFrame>
    </div>

    {showOrnaments && (
      <>
        <CornerOrnament className="is-top-right" />
        <CornerOrnament className="is-bottom-left" />
      </>
    )}
  </div>
);
