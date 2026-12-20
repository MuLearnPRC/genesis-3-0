import React from 'react';
import './retro.css';

export type RetroTone = 'orange' | 'pink' | 'yellow' | 'periwinkle' | 'sky' | 'cream' | 'dark';

interface RetroBadgeProps {
  tone?: RetroTone;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
}

export const RetroBadge: React.FC<RetroBadgeProps> = ({
  tone = 'yellow',
  rotate = 0,
  className = '',
  children,
}) => (
  <span
    className={`retro-badge is-${tone} ${className}`.trim()}
    style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
  >
    {children}
  </span>
);

interface TicketCardProps {
  tone?: RetroTone;
  stubLabel: string;
  title: string;
  subtitle?: string;
  detail: string;
  icon?: React.ReactNode;
  tilt?: number;
  className?: string;
}

/**
 * Vintage perforated festival ticket card with semicircular side notches,
 * thick near-black border, offset shadow, and dashed tear line.
 */
export const TicketCard: React.FC<TicketCardProps> = ({
  tone = 'yellow',
  stubLabel,
  title,
  subtitle,
  detail,
  icon,
  tilt = 0,
  className = '',
}) => (
  <article
    className={`retro-ticket is-${tone} ${className}`.trim()}
    style={tilt ? ({ '--ticket-tilt': `${tilt}deg` } as React.CSSProperties) : undefined}
  >
    <div className="retro-ticket-stub">
      {icon && <span className="retro-ticket-icon" aria-hidden="true">{icon}</span>}
      <span className="retro-ticket-stub-label">{stubLabel}</span>
    </div>
    <div className="retro-ticket-tear" aria-hidden="true" />
    <div className="retro-ticket-body">
      <h3 className="retro-ticket-title">{title}</h3>
      {subtitle && <p className="retro-ticket-sub mono-data">{subtitle}</p>}
      <p className="retro-ticket-detail">{detail}</p>
    </div>
  </article>
);

interface GroovyDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
  className?: string;
}

/** Organic wavy cut-paper divider transitioning seamlessly between section bands */
export const GroovyDivider: React.FC<GroovyDividerProps> = ({
  topColor = 'transparent',
  bottomColor = '#FFF0C5',
  flip = false,
  className = '',
}) => (
  <div
    className={`groovy-divider ${flip ? 'is-flip' : ''} ${className}`.trim()}
    style={{ backgroundColor: topColor }}
    aria-hidden="true"
  >
    <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
      <path
        d="M 0 38 C 160 4, 340 68, 540 34 C 740 0, 920 66, 1120 30 C 1260 6, 1360 22, 1440 36 L 1440 72 L 0 72 Z"
        fill={bottomColor}
      />
      <path
        d="M 0 38 C 160 4, 340 68, 540 34 C 740 0, 920 66, 1120 30 C 1260 6, 1360 22, 1440 36"
        fill="none"
        stroke="#090909"
        strokeWidth="4"
      />
    </svg>
  </div>
);

interface RetroButtonBase {
  tone?: 'orange' | 'sky' | 'yellow' | 'cream' | 'pink' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
}

type RetroButtonAsButton = RetroButtonBase &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type RetroButtonAsLink = RetroButtonBase &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export const RetroButton: React.FC<RetroButtonAsButton | RetroButtonAsLink> = (props) => {
  const { tone = 'orange', size = 'md', className = '', children, ...rest } = props;
  const cls = `retro-btn is-${tone} is-${size} ${className}`.trim();
  if ('href' in props && props.href) {
    return (
      <a className={cls} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button
      className={cls}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
};
