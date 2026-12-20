import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { GroovyBackground } from './retro/GroovyBackground';
import { GenesisWordmark } from './retro/GenesisWordmark';
import { MuLearnMark } from './retro/MuLearnMark';
import { BackToTopSticker, GroovyFlower, SparkleStar4, VinylDisc } from './retro/GroovyMotifs';
import './FooterSection.css';

export const FooterSection: React.FC = () => (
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
        {/* Closing Monumental Brand Banner */}
        <div className="footer-brand-hero">
          <div className="groovy-sticker-pos hide-mobile footer-flower-l gsap-parallax-sticker">
            <GroovyFlower petalTone="yellow" centerTone="pink" size={78} spin />
          </div>
          <div className="groovy-sticker-interactive footer-vinyl-r">
            <VinylDisc label="PRC" sublabel="HYVE • 3.0" labelTone="sky" size={88} />
          </div>
          <div className="groovy-sticker-pos hide-mobile footer-spark gsap-parallax-sticker">
            <SparkleStar4 tone="cream" size={40} />
          </div>
          <div className="footer-brand-top">
            <span className="descriptor-type footer-descriptor">
              {EVENT_CONFIG.posterSubtitle}
            </span>
            <MuLearnMark tone="white" />
          </div>
          <GenesisWordmark showBurst showMeshInside className="footer-wordmark" />
        </div>

        {/* Cream Poster Footer Info Panel */}
        <div className="footer-info-panel">
          <div className="footer-info-inner">
            <div className="footer-grid">
              <div className="footer-col">
                <h3>About the Event</h3>
                <p>
                  A 24-hour national-level student hackathon organised by{' '}
                  <strong>{EVENT_CONFIG.organizers}</strong> in Chengannur, Kerala.
                </p>
                <div className="footer-venue-chip">
                  <MapPin size={16} strokeWidth={2.6} aria-hidden="true" />
                  <span>
                    <strong>{EVENT_CONFIG.venueName}</strong>, {EVENT_CONFIG.venueCity}
                  </span>
                </div>
              </div>

              <div className="footer-col">
                <h3>Explore</h3>
                <ul className="footer-link-list">
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#info">Pass Details</a></li>
                  <li><a href="#tracks">Technology Areas</a></li>
                  <li><a href="#journey">Timeline</a></li>
                  <li><a href="#registration">Registration Guide</a></li>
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
                      <span>
                        {EVENT_CONFIG.instagramHandle}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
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
              <p>
                © 2027 <strong>{EVENT_CONFIG.fullName}</strong> · Organised by{' '}
                <strong>{EVENT_CONFIG.organizers}</strong> · {EVENT_CONFIG.venueCity}
              </p>
              <BackToTopSticker />
            </div>
          </div>
        </div>
      </div>
    </GroovyBackground>
  </footer>
);
