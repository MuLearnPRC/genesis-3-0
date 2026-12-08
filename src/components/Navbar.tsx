import React, { useEffect, useState } from 'react';
import { ExternalLink, Menu, Moon, Sun, X } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import './Navbar.css';

interface NavbarProps {
  nightShift: boolean;
  onToggleNightShift: () => void;
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#tracks', id: 'tracks', label: 'Tracks' },
  { href: '#journey', id: 'journey', label: 'Journey' },
  { href: '#registration', id: 'registration', label: 'Register' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  nightShift,
  onToggleNightShift,
  onReplayIntro,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: 0,
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand-group">
          <a href="#home" className="brand-lockup" aria-label="GENESIS 3.0 Home">
            <svg
              width="30"
              height="30"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="brand-crest"
            >
              <polygon
                points="18,2 32,10 32,26 18,34 4,26 4,10"
                fill="#1E1415"
                stroke="#D9A74A"
                strokeWidth="1.6"
              />
              <path d="M11 13 L8 8 L14 11" stroke="#D9A74A" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M25 13 L28 8 L22 11" stroke="#D9A74A" strokeWidth="1.8" strokeLinecap="round" />
              <polygon points="18,10 25,18 18,27 11,18" fill="#C4251C" stroke="#F2CB79" strokeWidth="1.2" />
              <circle cx="18" cy="18" r="2.2" fill="#FF9E2C" />
            </svg>
            <span className="brand-title">{EVENT_CONFIG.name}</span>
          </a>
          <button
            type="button"
            className="brand-edition-badge"
            onClick={onReplayIntro}
            title="Replay GENESIS 3.0 opening reveal"
            aria-label="Replay GENESIS 3.0 opening reveal"
          >
            {EVENT_CONFIG.edition}
          </button>
        </div>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${activeSection === link.id ? 'is-active' : ''}`}
              aria-current={activeSection === link.id ? 'true' : undefined}
              onClick={() => handleLinkClick(link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="lighting-toggle"
            onClick={onToggleNightShift}
            aria-pressed={nightShift}
            title="Switch between Pagoda Courtyard and Night Shift LED lighting"
          >
            {nightShift ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
            <span>{nightShift ? 'Night Shift' : 'Courtyard'}</span>
          </button>

          <a
            href={EVENT_CONFIG.makemypassUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm nav-register-btn"
          >
            <span>Register Now</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="nav-mobile-drawer">
          <nav className="container nav-mobile-links" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-mobile-link ${activeSection === link.id ? 'is-active' : ''}`}
                aria-current={activeSection === link.id ? 'true' : undefined}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={EVENT_CONFIG.makemypassUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => setMenuOpen(false)}
            >
              <span>Register Now on MakeMyPass</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
