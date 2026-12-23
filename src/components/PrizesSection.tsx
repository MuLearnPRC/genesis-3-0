import React from 'react';
import { Award, CheckCircle2, CreditCard, FileCheck2, Gift, Layers, Ticket, Trophy, Users } from 'lucide-react';
import { EVENT_CONFIG, isEarlyBirdActive } from '../config/event';
import { MULEARN_CONDITIONS, PRIZE_CATEGORIES } from '../data/content';
import { GroovyBackground } from './retro/GroovyBackground';
import { RetroPanel, DashedFrame } from './retro/RetroPanel';
import { RetroBadge, TicketCard } from './retro/RetroUI';
import { GroovyFlower, SpinningStamp } from './retro/GroovyMotifs';
import './PrizesSection.css';

export const PrizesSection: React.FC = () => {
  const earlyBird = isEarlyBirdActive();
  return (
  <section id="prizes" className="prizes-band">
    <GroovyBackground
      variant="warm"
      className="prizes-groovy-bg"
      topWave
      bottomWave
      waveColor="#FFF0C5"
      waveAccent="#F7D77A"
      waveSeed={2}
    >
      <div className="container prizes-container groovy-reveal">
        {/* 04. PRIZE POOL */}
        <div className="retro-section-head">
          <h2 className="retro-section-title is-cream">{EVENT_CONFIG.prizePool} in Rewards</h2>
          <p className="retro-section-lead on-bright">
            The rewards go beyond the winners&apos; podium. From main competition prizes to mystery gifts and surprise in-event rewards, {EVENT_CONFIG.fullName} brings multiple opportunities to earn recognition.
          </p>
        </div>

        <div className="prizes-hero-wrap">
          <div className="groovy-sticker-pos hide-mobile prizes-flower-l gsap-parallax-sticker">
            <GroovyFlower petalTone="yellow" centerTone="pink" size={80} spin />
          </div>
          <div className="groovy-sticker-pos hide-mobile prizes-stamp-r gsap-parallax-sticker">
            <SpinningStamp
              idSuffix="prize"
              tone="sky"
              size={122}
              centerLabel="WIN"
              text="GENESIS 3.0 • ₹1,00,000 PRIZE POOL •"
            />
          </div>
          <RetroPanel
            tabText="Total Prize & Reward Pool"
            showOrnaments
            className="prizes-panel"
            innerClassName="prizes-panel-inner"
          >
            <p className="prizes-amount mono-data">{EVENT_CONFIG.prizePool}</p>
            <div className="prize-categories-grid">
              {PRIZE_CATEGORIES.map((item, idx) => (
                <article key={item.title} className={`prize-cat-card is-${item.tone}`}>
                  <span className="prize-cat-icon" aria-hidden="true">
                    {idx === 0 ? (
                      <Trophy size={18} strokeWidth={2.6} />
                    ) : idx === 1 ? (
                      <Gift size={18} strokeWidth={2.6} />
                    ) : (
                      <Ticket size={18} strokeWidth={2.6} />
                    )}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
            <p className="prizes-cert-badge">
              <CheckCircle2 size={17} strokeWidth={2.6} aria-hidden="true" />
              <span>Certificates will be provided for all participants in Phase 1 and Phase 2.</span>
            </p>
            <p className="prizes-disclaimer">
              The {EVENT_CONFIG.prizePool} figure represents the planned overall prize and reward pool, including main competition awards, mystery gifts and in-event prizes. The individual allocation across these categories will be announced separately.
            </p>
          </RetroPanel>
        </div>

        {/* 05. PARTICIPATION DETAILS */}
        <div className="participation-block">
          <h3 className="retro-subhead is-cream">Who Can Participate?</h3>
          <p className="participation-lead">
            Eligible student teams from colleges and universities across India. Final eligibility requirements will be communicated through the official registration guidelines.
          </p>
          <div className="participation-tickets-grid">
            <TicketCard
              tone="yellow"
              stubLabel="Team"
              title="Max 4 Members"
              subtitle="CHANGES REQUIRE APPROVAL"
              detail="Finalist teams must confirm member details. Changes to team composition after selection require organiser approval."
              icon={<Users size={20} strokeWidth={2.5} />}
              tilt={-1}
            />
            <TicketCard
              tone="sky"
              stubLabel="Finalists"
              title="25–30 Teams"
              subtitle="PHASE 2 OFFLINE FINALE"
              detail="25–30 teams are shortlisted from Phase 1 (online ideathon) to compete at Providence College of Engineering."
              icon={<Layers size={20} strokeWidth={2.5} />}
              tilt={0.8}
            />
            <TicketCard
              tone="pink"
              stubLabel={earlyBird ? 'Early Bird' : 'Fee'}
              title={earlyBird ? `${EVENT_CONFIG.earlyBirdFeeAmount} per Team` : `${EVENT_CONFIG.standardFeeAmount} per Team`}
              subtitle={earlyBird ? 'WAS ₹2,500 · TILL 31 DEC 2026' : 'PHASE 2 ONLY · NOT PER PERSON'}
              detail={
                earlyBird
                  ? 'Early Bird discount (23–31 Dec 2026) saves ₹500 per team (not per person). Standard fee after 31 Dec is ₹2,500 per team. Phase 1 is FREE with a participation certificate. Waived for qualifying μLearn Level 5+ teams.'
                  : 'Phase 1 is FREE to register and includes a free ideathon certificate. Only teams entering Phase 2 pay ₹2,500 per team (waived for qualifying μLearn Level 5+ teams).'
              }
              icon={<CreditCard size={20} strokeWidth={2.5} />}
              tilt={-0.8}
            />
          </div>

          <div className="participation-benefits-grid" aria-label="Participation Benefits">
            <article className="benefit-highlight-card is-yellow">
              <span className="benefit-highlight-icon" aria-hidden="true">
                <Award size={20} strokeWidth={2.6} />
              </span>
              <div>
                <h4>Certificates for Everyone</h4>
                <p>Free participation certificates for all Phase 1 (ideathon) and Phase 2 participants.</p>
              </div>
            </article>
            <article className="benefit-highlight-card is-sky">
              <span className="benefit-highlight-icon" aria-hidden="true">
                <FileCheck2 size={20} strokeWidth={2.6} />
              </span>
              <div>
                <h4>Duty Leave Support</h4>
                <p>
                  Phase 1 certificates can be submitted as supporting documentation for duty leave applications at participants&apos; colleges. Approval is subject to your institution&apos;s policies.
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* 06. SPECIAL μLEARN BENEFIT */}
        <div className="mulearn-benefit-card">
          <DashedFrame className="mulearn-benefit-inner">
            <div className="mulearn-benefit-head">
              <RetroBadge tone="yellow">
                <span className="preserve-case">μLearn Team Benefit</span>
              </RetroBadge>
              <h3>Your μLearn Journey Comes with a Perk.</h3>
              <p className="mulearn-equation">
                Two Eligible μLearn Level 5+ Members = <strong>One Free Phase 2 Team Ticket.</strong>
              </p>
              <p className="mulearn-desc">
                A team that includes at least two eligible μLearn members who have attained Level 5 or above qualifies for a free team participation ticket for the offline hackathon, subject to verification.
              </p>
            </div>
            <ul className="mulearn-list">
              {MULEARN_CONDITIONS.map((step) => (
                <li key={step}>
                  <CheckCircle2 size={17} strokeWidth={2.6} aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <p className="mulearn-footnote">
              The free ticket waives the Phase 2 team participation fee (₹2,000 Early Bird / ₹2,500 standard). It does not automatically cover travel, accommodation or any other expenses unless separately specified by the organisers. Verification procedures and supporting proof requirements will be communicated during finalist confirmation.
            </p>
          </DashedFrame>
        </div>
      </div>
    </GroovyBackground>
  </section>
  );
};
