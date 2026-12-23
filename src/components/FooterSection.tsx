import React from 'react';
import { CalendarDays, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { isPlainLeftClick } from '../utils/isPlainLeftClick';
import { GroovyBackground } from './retro/GroovyBackground';
import { DashedFrame } from './retro/RetroPanel';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { MuLearnMark } from './retro/MuLearnMark';
import { BackToTopSticker, GroovyFlower, SparkleStar4, VinylDisc } from './retro/GroovyMotifs';
import './FooterSection.css';

interface FooterSectionProps {
  onNavigate?: (path: string) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onNavigate }) => {
  const handleLegalClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate || !isPlainLeftClick(e)) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
  <footer id="contact" className="footer-retro-section">
    <GroovyBackground
      variant="footer"
      className="footer-groovy-bg"
      topWave
      waveColor="#FFF0C5"
      waveAccent="#65BCEB"
      waveSeed={3}
    >
      <div className="container footer-container">
        <div className="footer-brand-hero">
          <div className="groovy-sticker-pos hide-mobile footer-spark gsap-parallax-sticker">
            <SparkleStar4 tone="cream" size={40} />
          </div>
          <div className="footer-brand-top">
            <span className="descriptor-type footer-descriptor">
              {EVENT_CONFIG.tagline}
            </span>
            <MuLearnMark tone="white" />
          </div>
          <GenesisWordmark showBurst showMeshInside className="footer-wordmark" />
        </div>

        <div className="footer-info-panel">
          <div className="groovy-sticker-pos hide-mobile footer-flower-l gsap-parallax-sticker">
            <GroovyFlower petalTone="yellow" centerTone="pink" size={78} spin />
          </div>
          <div className="groovy-sticker-interactive footer-vinyl-r">
            <VinylDisc label="GENESIS" sublabel="μLearn × HYVE" labelTone="sky" size={88} />
          </div>
          <DashedFrame className="footer-info-inner">
            <div className="footer-grid">
              <div className="footer-col">
                <h3>{EVENT_CONFIG.fullName}</h3>
                <p>
                  <strong>{EVENT_CONFIG.tagline}</strong> {EVENT_CONFIG.subtitle}. Organised by{' '}
                  <strong>{EVENT_CONFIG.organizersFull}</strong>.
                </p>
                <div className="footer-venue-chip">
                  <MapPin size={16} strokeWidth={2.6} aria-hidden="true" />
                  <span>
                    <strong>{EVENT_CONFIG.venueName}</strong>, {EVENT_CONFIG.venueCity}.
                  </span>
                </div>
                <div className="footer-venue-chip is-sky">
                  <CalendarDays size={16} strokeWidth={2.6} aria-hidden="true" />
                  <span>
                    <strong>{EVENT_CONFIG.phase1Date}</strong>: 6-Hour Online Ideathon (10:00 AM – 4:00 PM IST)
                    <br />
                    <strong>{EVENT_CONFIG.phase2Date}</strong>: 24-Hour Offline Hackathon (Starts 2:00 PM IST)
                    <br />
                    <strong>{EVENT_CONFIG.prizePool}</strong> Prize &amp; Reward Pool
                  </span>
                </div>
              </div>

              <div className="footer-col">
                <h3>Quick Links</h3>
                <ul className="footer-link-list">
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#challenge">Competition Format</a></li>
                  <li><a href="#prizes">Prizes</a></li>
                  <li><a href="#schedule">Timeline</a></li>
                  <li><a href="#evaluation">Evaluation</a></li>
                  <li><a href="#editions">Previous Editions</a></li>
                  <li><a href="#register">Register</a></li>
                  <li><a href="#faq">FAQs</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h3>Connect with Us</h3>
                <ul className="footer-contact-list">
                  <li>
                    <a
                      href={EVENT_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                        <circle cx="12" cy="12" r="4.2" />
                        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                      </svg>
                      <span>{EVENT_CONFIG.instagramHandle}</span>
                      <ExternalLink size={13} strokeWidth={2.6} aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${EVENT_CONFIG.email}`}>
                      <Mail size={16} strokeWidth={2.5} aria-hidden="true" />
                      <span>{EVENT_CONFIG.email}</span>
                    </a>
                  </li>
                  {EVENT_CONFIG.coordinators.map((coord) => (
                    <li key={coord.name}>
                      <a href={coord.tel}>
                        <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
                        <span>
                          {coord.name}: <strong className="mono-data">{coord.phone}</strong>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="footer-bottom-bar">
              <div className="footer-bottom-meta">
                <p>© 2027 GENESIS 3.0. All Rights Reserved.</p>
                <nav className="footer-legal-links" aria-label="Legal">
                  <a href="/code-of-conduct" onClick={(e) => handleLegalClick(e, '/code-of-conduct')}>
                    Code of Conduct
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="/terms" onClick={(e) => handleLegalClick(e, '/terms')}>
                    Terms &amp; Conditions
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="/refund-policy" onClick={(e) => handleLegalClick(e, '/refund-policy')}>
                    Refund Policy
                  </a>
                </nav>
              </div>
              <BackToTopSticker />
            </div>
          </DashedFrame>
        </div>
      </div>
    </GroovyBackground>
  </footer>
  );
};
