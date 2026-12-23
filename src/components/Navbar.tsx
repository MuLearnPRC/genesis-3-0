import React, { useEffect, useRef, useState } from 'react';
import { Menu, RotateCcw, X } from 'lucide-react';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { DashedFrame } from './retro/RetroPanel';
import { EditionBurst } from './retro/EditionBurst';
import { MuLearnMark } from './retro/MuLearnMark';
import './Navbar.css';

interface NavbarProps {
  onReplayIntro: () => void;
}

const NAV_LINKS: ReadonlyArray<{ href: string; id: string; label: string; color: string }> = [
  { href: '#about', id: 'about', label: 'About', color: 'var(--g-yellow)' },
  { href: '#challenge', id: 'challenge', label: 'Format', color: 'var(--g-pink)' },
  { href: '#prizes', id: 'prizes', label: 'Prizes', color: 'var(--g-orange)' },
  { href: '#schedule', id: 'schedule', label: 'Timeline', color: 'var(--g-yellow)' },
  { href: '#evaluation', id: 'evaluation', label: 'Evaluation', color: 'var(--g-sky)' },
  { href: '#editions', id: 'editions', label: 'Editions', color: 'var(--g-periwinkle)' },
  { href: '#faq', id: 'faq', label: 'FAQs', color: 'var(--g-pink)' },
];

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('#home');
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const restoreFocusRef = useRef(true);

  const closeMenu = (restoreFocus: boolean) => {
    restoreFocusRef.current = restoreFocus;
    setMenuOpen(false);
  };

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);

      // Keep top hero free of active pill
      if (scrollY < 160) {
        setActiveHash('#home');
        return;
      }

      // Deterministic scroll-spy against a single focal line below the fixed navbar
      const probe = Math.max(120, Math.min(220, window.innerHeight * 0.28));
      let nextHash = '#home';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probe) {
          nextHash = link.href;
        }
      }

      // At the bottom of the document, always highlight the final tab (FAQs)
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        nextHash = NAV_LINKS[NAV_LINKS.length - 1].href;
      }

      setActiveHash(nextHash);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('hashchange', scheduleUpdate);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    restoreFocusRef.current = true;
    const toggleBtn = toggleBtnRef.current;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const firstDrawerLink = drawerRef.current?.querySelector<HTMLElement>('a, button');
    firstDrawerLink?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu(true);
      } else if (e.key === 'Tab' && drawerRef.current) {
        const focusables = [
          ...(toggleBtnRef.current ? [toggleBtnRef.current] : []),
          ...Array.from(drawerRef.current.querySelectorAll<HTMLElement>('a, button')),
        ];
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900) closeMenu(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      if (restoreFocusRef.current) {
        toggleBtn?.focus({ preventScroll: true });
      }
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
            onClick={() => {
              setActiveHash('#home');
              closeMenu(false);
            }}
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
                  onClick={() => setActiveHash(link.href)}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Brand Mark & Mobile Toggle */}
        <div className="retro-nav-actions">
          <MuLearnMark tone="ink" className="retro-nav-mulearn" />
          <button
            ref={toggleBtnRef}
            type="button"
            className="retro-nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="retro-mobile-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => (menuOpen ? closeMenu(true) : setMenuOpen(true))}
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
            onClick={() => closeMenu(true)}
          />
          <div
            ref={drawerRef}
            id="retro-mobile-drawer"
            className="retro-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <DashedFrame className="retro-mobile-drawer-inner">
              <ul className="retro-mobile-links">
                {NAV_LINKS.map((link) => {
                  const active = activeHash === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className={`retro-mobile-pill ${active ? 'is-active' : ''}`}
                        style={{ ['--pill-bg' as string]: link.color }}
                        aria-current={active ? 'location' : undefined}
                        onClick={() => {
                          setActiveHash(link.href);
                          closeMenu(false);
                        }}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="retro-mobile-drawer-foot">
                <button
                  type="button"
                  className="retro-mobile-replay"
                  onClick={() => {
                    closeMenu(false);
                    onReplayIntro();
                  }}
                >
                  <RotateCcw size={14} strokeWidth={2.8} aria-hidden="true" />
                  <span>Replay Intro Poster</span>
                </button>
              </div>
            </DashedFrame>
          </div>
        </>
      )}
    </header>
  );
};
