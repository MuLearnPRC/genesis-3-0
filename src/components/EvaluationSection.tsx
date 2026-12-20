import React from 'react';
import { Award, CheckSquare, Scale, Sparkles } from 'lucide-react';
import { CHECKPOINTS, EVALUATION_CRITERIA } from '../data/content';
import { RetroBadge } from './retro/RetroUI';
import { SparkleStar4 } from './retro/GroovyMotifs';
import './EvaluationSection.css';

export const EvaluationSection: React.FC = () => (
  <section id="evaluation" className="section-band section-band-cream eval-section">
    <div className="container groovy-reveal">
      <div className="retro-section-head eval-head">
        <div className="groovy-sticker-pos hide-mobile eval-spark-l gsap-parallax-sticker">
          <SparkleStar4 tone="yellow" size={42} />
        </div>
        <div className="groovy-sticker-pos hide-mobile eval-spark-r gsap-parallax-sticker">
          <SparkleStar4 tone="sky" size={40} />
        </div>
        <h2 className="retro-section-title is-orange">Evaluations &amp; Shortlisting</h2>
        <p className="retro-section-lead">
          Two preliminary evaluation checkpoints will be held during the 24-hour hackathon, leading to the final evaluation for the top 8 to 10 teams.
        </p>
      </div>

      <div className="eval-cards-grid">
        {CHECKPOINTS.map((ev, idx) => (
          <article key={ev.id} className={`eval-card is-${ev.tone}`}>
            <div className="eval-card-top">
              <RetroBadge tone="dark">{ev.badge}</RetroBadge>
              <span className="eval-icon-disc" aria-hidden="true">
                {idx === 2 ? (
                  <Award size={20} strokeWidth={2.6} />
                ) : (
                  <CheckSquare size={20} strokeWidth={2.6} />
                )}
              </span>
            </div>
            <h3>{ev.title}</h3>
            <p className="eval-time mono-data">{ev.time}</p>
            <p className="eval-desc">{ev.description}</p>
          </article>
        ))}
      </div>

      <div className="eval-why-box">
        <div className="eval-why-icon" aria-hidden="true">
          <Sparkles size={22} strokeWidth={2.6} />
        </div>
        <div>
          <h3>Why shortlist only 8–10 teams?</h3>
          <p>
            The staged process is intended to make the judging process more efficient and manageable, while allowing judges to focus their time on the strongest developing solutions.
          </p>
        </div>
      </div>

      <div className="eval-criteria-block">
        <div className="eval-criteria-head">
          <RetroBadge tone="yellow">
            <Scale size={14} strokeWidth={2.6} aria-hidden="true" />
            <span>Evaluation Framework</span>
          </RetroBadge>
          <h3>Official Evaluation Criteria</h3>
        </div>
        <div className="eval-criteria-grid">
          {EVALUATION_CRITERIA.map((c, idx) => (
            <article key={c.title} className={`criteria-card is-${c.tone}`}>
              <span className="criteria-num mono-data">0{idx + 1}</span>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
        <p className="eval-criteria-note">
          Final scoring weightage and judging procedures will be announced before the relevant phase.
        </p>
      </div>
    </div>
  </section>
);
