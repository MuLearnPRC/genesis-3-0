import React, { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { FAQS } from '../data/content';
import { RetroPanel } from './retro/RetroPanel';
import { RetroButton } from './retro/RetroUI';
import { CheckeredTape, GroovyFlower, SpinningStamp } from './retro/GroovyMotifs';
import './FaqSection.css';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="section-band section-band-cream faq-section">
      <div className="container groovy-reveal">
        <div className="retro-section-head">
          <h2 className="retro-section-title is-orange">Frequently Asked Questions</h2>
          <p className="retro-section-lead">
            Key details on the two independent phases, planned ₹1,00,000 reward pool, and the free μLearn team ticket benefit.
          </p>
        </div>

        <div className="faq-grid">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  id={`faq-btn-${idx}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className="faq-num mono-data">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="faq-q">{item.q}</span>
                  <ChevronDown
                    size={20}
                    strokeWidth={2.8}
                    className="faq-chevron"
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-btn-${idx}`}
                  className="faq-panel"
                >
                  <div className="faq-panel-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 12. FINAL CALL TO ACTION */}
        <div id="register" className="final-cta-wrap">
          <CheckeredTape tone="yellow" className="final-cta-tape" />
          <div className="groovy-sticker-pos hide-mobile final-cta-stamp gsap-parallax-sticker">
            <SpinningStamp
              idSuffix="cta"
              tone="pink"
              size={122}
              centerLabel="21"
              centerSublabel="JAN"
              text="APPLY NOW • MAX 4 • PHASE 1 IDEATHON • "
            />
          </div>
          <div className="groovy-sticker-pos hide-mobile final-cta-flower gsap-parallax-sticker">
            <GroovyFlower petalTone="yellow" centerTone="sky" size={70} />
          </div>
          <RetroPanel
            tabText="Final Call"
            showOrnaments
            className="final-cta-panel"
            innerClassName="final-cta-inner"
          >
            <h2 className="poster-headline-blue final-cta-title">
              Two Challenges. Two Phases. One Stage to Innovate.
            </h2>
            <p className="final-cta-copy">
              GENESIS 3.0 is designed to challenge more than technical knowledge. It is about adaptability, creativity, collaboration and the ability to approach unfamiliar problems with confidence. With two independent challenges, a national-level participant pool, a 24-hour offline hackathon and an exciting reward ecosystem, GENESIS 3.0 aims to deliver an innovation experience that goes beyond conventional hackathons.
            </p>
            <p className="final-cta-question">
              GENESIS 3.0 – Where Innovation Begins.
            </p>
            <RetroButton
              href={EVENT_CONFIG.makemypassUrl}
              target="_blank"
              rel="noopener noreferrer"
              tone="orange"
              size="lg"
            >
              <span>Register for GENESIS 3.0</span>
              <ExternalLink size={18} strokeWidth={2.8} aria-hidden="true" />
            </RetroButton>
            <p className="final-cta-org">
              <strong>{EVENT_CONFIG.fullName}</strong> · Organised by {EVENT_CONFIG.organizersFull}, {EVENT_CONFIG.venueCity}.
            </p>
          </RetroPanel>
        </div>
      </div>
    </section>
  );
};
