import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import {
  AuspiciousCloudMotif,
  EndlessKnotMotif,
  PlumRosetteMotif,
} from './Motifs';
import './FooterSection.css';

const InstagramIcon: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const FooterSection: React.FC = () => {
  return (
    <footer id="contact" className="footer-section">
      <div className="footer-ornaments-bg" aria-hidden="true">
        <PlumRosetteMotif size={76} className="footer-rosette-left" />
        <AuspiciousCloudMotif size={120} className="footer-cloud-right" />
      </div>
      <div className="container scroll-3d-reveal">
        <div className="footer-columns">
          {/* Column 1: GENESIS 3.0 Brand */}
          <div className="footer-col">
            <div className="footer-brand-row">
              <h3 className="footer-brand-name">{EVENT_CONFIG.name}</h3>
              <span className="footer-edition-badge">{EVENT_CONFIG.edition}</span>
            </div>
            <p className="footer-summary">
              A National Level Hackathon bringing innovation, cyber-lantern craft, and
              student technology builders together.
            </p>
            <a
              href={EVENT_CONFIG.makemypassUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm footer-reg-btn"
            >
              <span>Register on MakeMyPass</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>

          {/* Column 2: Location */}
          <div className="footer-col">
            <h4 className="footer-col-heading">Location</h4>
            <div className="footer-location-row">
              <MapPin size={18} className="footer-icon" aria-hidden="true" />
              <div>
                <p className="footer-venue-name">{EVENT_CONFIG.venueName}</p>
                <p className="footer-venue-city">{EVENT_CONFIG.venueCity}</p>
              </div>
            </div>
          </div>

          {/* Column 3: Connect With Us */}
          <div className="footer-col">
            <h4 className="footer-col-heading">Connect With Us</h4>
            <div className="footer-links-list">
              <a
                href={EVENT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <InstagramIcon />
                <span>{EVENT_CONFIG.instagramHandle}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${EVENT_CONFIG.email}`}
                className="footer-contact-link"
              >
                <Mail size={18} aria-hidden="true" />
                <span>{EVENT_CONFIG.email}</span>
              </a>
              {EVENT_CONFIG.coordinators.map((coord) => (
                <a
                  key={coord.phone}
                  href={coord.tel}
                  className="footer-contact-link"
                >
                  <Phone size={18} aria-hidden="true" />
                  <span>
                    {coord.name}: {coord.phone}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2027 {EVENT_CONFIG.fullName}. All rights reserved.
          </p>
          <div className="footer-organizers">
            <span>Providence ________</span>
            <EndlessKnotMotif size={20} className="footer-bottom-knot" />
            <span>μLearn PRC</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
