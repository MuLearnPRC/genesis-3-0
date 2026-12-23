import React from 'react';
import { Award, CheckCircle2, CreditCard, FileCheck2, Gift, Layers, Medal, Trophy, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { EXTRA_REWARD_POOL, MAIN_PRIZES, MULEARN_CONDITIONS } from '../data/content';
import { GroovyBackground } from './retro/GroovyBackground';
import { RetroPanel, DashedFrame } from './retro/RetroPanel';
import { RetroBadge, TicketCard } from './retro/RetroUI';
import { GroovyFlower, SpinningStamp } from './retro/GroovyMotifs';
import './PrizesSection.css';

interface PrizesSectionProps {
  earlyBird: boolean;
}

export const PrizesSection: React.FC<PrizesSectionProps> = ({ earlyBird }) => (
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
            Compete for main awards, mystery gifts, and surprise in-event rewards across the 24-hour sprint.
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

            <div className="prize-podium" role="region" aria-label="Main prize distribution">
              {MAIN_PRIZES.map((prize) => (
                <article
                  key={prize.rank}
                  className={`prize-podium-step is-${prize.tone} is-rank-${prize.podiumOrder}`}
                >
                  <span className="prize-podium-icon" aria-hidden="true">
                    {prize.podiumOrder === 2 ? (
                      <Trophy size={22} strokeWidth={2.5} />
                    ) : (
                      <Medal size={20} strokeWidth={2.5} />
                    )}
                  </span>
                  <span className="prize-podium-rank mono-data">{prize.rank}</span>
                  <h3 className="prize-podium-amount mono-data">{prize.amount}</h3>
                  <span className="prize-podium-label">{prize.title}</span>
                </article>
              ))}
            </div>

            <div className="prize-extras-strip">
              <span className="prize-extras-icon" aria-hidden="true">
                <Gift size={20} strokeWidth={2.5} />
              </span>
              <div className="prize-extras-copy">
                <h3>Plus {EXTRA_REWARD_POOL.title}</h3>
                <p>{EXTRA_REWARD_POOL.desc}</p>
              </div>
            </div>
            <p className="prizes-cert-badge">
              <CheckCircle2 size={17} strokeWidth={2.6} aria-hidden="true" />
              <span>Certificates will be provided for all participants in Phase 1 and Phase 2.</span>
            </p>
          </RetroPanel>
        </div>

        {/* 05. PARTICIPATION DETAILS */}
        <div className="participation-block">
          <h3 className="retro-subhead is-cream">Open to Student Teams Across India</h3>
          <p className="participation-lead">
            Colleges and universities nationwide are welcome to form teams and compete. Final eligibility details are published in the official registration guidelines.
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
                  ? 'No payment upfront. Register during Early Bird (23–31 Dec 2026) and pay ₹2,000 per team only if you reach Phase 2 (₹2,500 after 31 Dec). Waived for μLearn Level 5+ teams.'
                  : 'No payment upfront. Pay ₹2,500 per team only if you reach Phase 2 (waived for μLearn Level 5+ teams). Phase 1 includes a participation certificate.'
              }
              icon={<CreditCard size={20} strokeWidth={2.5} />}
              tilt={-0.8}
            />
          </div>

          <div className="participation-benefits-grid" role="region" aria-label="Participation Benefits">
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
                  Attach your Phase 1 certificate to college duty leave applications. Final approval depends on your college.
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
                A team with at least two μLearn members at Level 5 or above gets a free team ticket for the offline hackathon after verification.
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
              The free ticket waives the Phase 2 team participation fee (₹2,000 Early Bird / ₹2,500 standard). It does not automatically cover travel, accommodation or any other expenses unless separately specified by the organisers. We share verification steps during finalist confirmation.
            </p>
          </DashedFrame>
        </div>
      </div>
    </GroovyBackground>
  </section>
);
