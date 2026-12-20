import React, { useEffect, useState } from 'react';
import { Menu, RotateCcw, X } from 'lucide-react';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { EditionBurst } from './retro/EditionBurst';
import './Navbar.css';

interface NavbarProps {
  onReplayIntro: () => void;
}

const NAV_LINKS: ReadonlyArray<{ href: string; label: string; color: string }> = [
  { href: '#about', label: 'About', color: 'var(--g-yellow)' },
  { href: '#challenge', label: 'Format', color: 'var(--g-pink)' },
  { href: '#evaluation', label: 'Evaluation', color: 'var(--g-sky)' },
  { href: '#prizes', label: 'Prizes', color: 'var(--g-orange)' },
  { href: '#editions', label: 'Editions', color: 'var(--g-periwinkle)' },
  { href: '#faq', label: 'FAQs', color: 'var(--g-yellow)' },
];

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'challenge', 'evaluation', 'prizes', 'schedule', 'editions', 'faq', 'register', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header className={`retro-nav-shell ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="retro-nav-bar" aria-label="Primary navigation">
        {/* Compact Brand Cluster */}
        <div className="retro-nav-brand">
          <a
            href="#home"
            className="retro-nav-wordmark-link"
            aria-label="GENESIS 3.0 Home"
            onClick={() => setMenuOpen(false)}
          >
            <GenesisWordmark compact showBurst={false} showMeshInside={false} fill="#F0440D" />
          </a>
          <button
            type="button"
            className="retro-nav-burst-btn"
            onClick={onReplayIntro}
            title="Replay opening poster (cycles themes 1 → 2 → 3)"
            aria-label="Replay GENESIS 3.0 opening poster"
          >
            <EditionBurst size="sm" />
          </button>
        </div>

        {/* Desktop Pill Links */}
        <ul className="retro-nav-links">
          {NAV_LINKS.map((link) => {
            const active = activeHash === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`retro-nav-pill ${active ? 'is-active' : ''}`}
                  style={{ ['--pill-bg' as string]: link.color }}
                  aria-current={active ? 'location' : undefined}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Toggle (Register button removed per user direction) */}
        <div className="retro-nav-actions">
          <button
            type="button"
            className="retro-nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="retro-mobile-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} strokeWidth={3} /> : <Menu size={20} strokeWidth={3} />}
          </button>
        </div>
      </nav>

      {/* Custom Retro Mobile Drawer + Backdrop tap-to-close */}
      {menuOpen && (
        <>
          <div
            className="retro-mobile-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="retro-mobile-drawer"
            className="retro-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="retro-mobile-drawer-inner">
              <ul className="retro-mobile-links">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`retro-mobile-pill ${activeHash === link.href ? 'is-active' : ''}`}
                      style={{ ['--pill-bg' as string]: link.color }}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="retro-mobile-drawer-foot">
                <button
                  type="button"
                  className="retro-mobile-replay"
                  onClick={() => {
                    setMenuOpen(false);
                    onReplayIntro();
                  }}
                >
                  <RotateCcw size={14} strokeWidth={2.8} aria-hidden="true" />
                  <span>Replay Intro Poster</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
