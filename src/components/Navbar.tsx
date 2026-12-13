import React, { useEffect, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { EndlessKnotMotif } from './Motifs';
import './Navbar.css';

interface NavbarProps {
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

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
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

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand-group">
          <a href="#home" className="brand-lockup" aria-label="GENESIS 3.0 Home">
            <EndlessKnotMotif size={26} interactive={false} />
            <span className="brand-title">{EVENT_CONFIG.name}</span>
          </a>
          <button
            type="button"
            className="brand-edition-badge"
            onClick={onReplayIntro}
            title="Replay GENESIS 3.0 opening reveal (第三回 · シティーポップ)"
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
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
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
