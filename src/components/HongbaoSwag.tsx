import React, { useState } from 'react';
import { Check, Coffee, Copy, Cpu, Sparkles, Ticket, Zap } from 'lucide-react';
import {
  AuspiciousCloudMotif,
  EndlessKnotMotif,
  FoldingFanMotif,
  GoldIngotMotif,
  LuckyCoinsMotif,
  OctagonFrameMotif,
  StarburstMotif,
} from './Motifs';
import './HongbaoSwag.css';

interface HongbaoDrop {
  id: string;
  kind: string;
  title: string;
  detail: string;
  code: string;
  validNote: string;
  icon: 'meal' | 'sponsor' | 'raffle' | 'mentor';
}

const HONGBAO_DROPS: HongbaoDrop[] = [
  {
    id: 'meal',
    kind: 'Meal Coupon',
    title: 'Midnight Bao & Spiced Chai Pass',
    detail:
      'Redeemable at the Courtyard Night Cart during the Saturday 00:30 Night Shift drop.',
    code: 'BAO-0206-HALL',
    validNote: 'Valid Feb 6–7 · Main Courtyard',
    icon: 'meal',
  },
  {
    id: 'sponsor',
    kind: 'Sponsor Discount Code',
    title: '₹4,000 Cloud & GPU Compute Credit',
    detail:
      'Instant sandbox cluster allocation for inference, vector stores, and weekend deployments.',
    code: 'FIREGOAT-GPU3',
    validNote: 'Activate at Check-In Terminal',
    icon: 'sponsor',
  },
  {
    id: 'raffle',
    kind: 'Raffle Ticket',
    title: 'Lantern Festival Grand Draw',
    detail:
      'Entered into the mechanical keyboard and hardware kit draw held on Feb 8 before demos.',
    code: 'NG-2027-088',
    validNote: 'Keep stub for Sunday 17:00 Draw',
    icon: 'raffle',
  },
  {
    id: 'mentor',
    kind: 'Mentor Fast-Pass Token',
    title: '15-Min Priority Architecture Review',
    detail:
      'Skip the mentor queue once during crunch hours for direct debugging or pitch feedback.',
    code: 'FASTPASS-03',
    validNote: 'One-time priority queue token',
    icon: 'mentor',
  },
];

export const HongbaoSwag: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isOpened, setIsOpened] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeDrop = HONGBAO_DROPS[selectedIndex];

  const handleUnseal = () => {
    setIsOpened(true);
    setCopiedCode(false);
  };

  const handleDrawAnother = () => {
    const next = (selectedIndex + 1) % HONGBAO_DROPS.length;
    setIsOpened(false);
    setCopiedCode(false);
    window.setTimeout(() => {
      setSelectedIndex(next);
      setIsOpened(true);
    }, 180);
  };

  const handleSelectSlot = (index: number) => {
    setSelectedIndex(index);
    setIsOpened(true);
    setCopiedCode(false);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeDrop.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(true);
    }
  };

  const renderDropIcon = (icon: HongbaoDrop['icon']) => {
    switch (icon) {
      case 'meal':
        return <Coffee size={20} aria-hidden="true" />;
      case 'sponsor':
        return <Cpu size={20} aria-hidden="true" />;
      case 'raffle':
        return <Ticket size={20} aria-hidden="true" />;
      case 'mentor':
        return <Zap size={20} aria-hidden="true" />;
    }
  };

  return (
    <section id="hongbao-swag" className="section-block hongbao-section">
      <div className="container scroll-3d-reveal">
        <div className="section-header section-header-ornate">
          <div className="header-fan-crest" aria-hidden="true">
            <FoldingFanMotif size={88} />
          </div>
          <h2>Check-In Hongbao &amp; Merch Kit</h2>
          <p className="section-lead">
            Every hacker receives a physical red envelope at GENESIS 3.0 check-in
            alongside the Fire Goat pass. Unseal the digital preview below to inspect
            what drops inside.
          </p>
        </div>

        <div className="hongbao-grid">
          {/* Interactive Red Envelope (Hongbao) Unsealer */}
          <div className="hongbao-stage-card ornate-frame">
            <div className="stage-top-bar">
              <div>
                <h3 className="stage-heading">Interactive Red Envelope</h3>
                <p className="stage-sub">
                  Pick a packet or break the gold seal to preview check-in drops.
                </p>
              </div>
              <div className="slot-tabs" role="tablist" aria-label="Hongbao reward previews">
                {HONGBAO_DROPS.map((drop, idx) => (
                  <button
                    key={drop.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedIndex === idx && isOpened}
                    className={`slot-tab ${
                      selectedIndex === idx && isOpened ? 'is-active' : ''
                    }`}
                    onClick={() => handleSelectSlot(idx)}
                  >
                    {drop.kind.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="envelope-arena">
              {!isOpened && (
                <div className="envelope-closed-hint" aria-hidden="true">
                  <AuspiciousCloudMotif size={88} />
                  <span>Tap the gold seal below to unseal</span>
                </div>
              )}
              {isOpened && (
                <div className="envelope-starburst" aria-hidden="true">
                  <StarburstMotif size={180} />
                </div>
              )}
              <div className={`hongbao-envelope ${isOpened ? 'is-opened' : ''}`}>
                {/* Inner Reward Card sliding out */}
                <div className="hongbao-insert" aria-live="polite">
                  <div className="insert-header">
                    <span className="insert-icon">{renderDropIcon(activeDrop.icon)}</span>
                    <span className="insert-kind">{activeDrop.kind}</span>
                  </div>
                  <h4 className="insert-title">{activeDrop.title}</h4>
                  <p className="insert-desc">{activeDrop.detail}</p>
                  <div className="insert-code-row">
                    <code className="insert-code mono-data">{activeDrop.code}</code>
                    <button
                      type="button"
                      className="copy-code-btn"
                      onClick={copyCode}
                      aria-label={`Copy code ${activeDrop.code}`}
                    >
                      {copiedCode ? <Check size={15} /> : <Copy size={15} />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <span className="insert-valid">{activeDrop.validNote}</span>
                </div>

                {/* Envelope Front Pocket */}
                <div className="envelope-pocket">
                  <div className="pocket-border" />
                  <div className="pocket-motifs" aria-hidden="true">
                    <GoldIngotMotif size={52} />
                    <EndlessKnotMotif size={34} />
                  </div>
                  <span className="pocket-monogram">GENESIS III · 2027</span>
                </div>

                {/* Top Flap & Metallic Gold Seal */}
                <div className="envelope-flap" />
                <button
                  type="button"
                  className="gold-seal-btn"
                  onClick={isOpened ? handleDrawAnother : handleUnseal}
                  aria-label={isOpened ? 'Draw next Hongbao reward' : 'Break seal and open Hongbao'}
                >
                  <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
                    <polygon
                      points="32,4 56,18 56,46 32,60 8,46 8,18"
                      fill="#D9A74A"
                      stroke="#181010"
                      strokeWidth="2"
                    />
                    <polygon
                      points="32,12 48,22 48,42 32,52 16,42 16,22"
                      fill="none"
                      stroke="#181010"
                      strokeWidth="1.5"
                    />
                    <path d="M24 22 L20 16 L28 19" stroke="#181010" strokeWidth="2" strokeLinecap="round" />
                    <path d="M40 22 L44 16 L36 19" stroke="#181010" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="32" cy="33" r="6" fill="#C4251C" stroke="#181010" strokeWidth="1.5" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="envelope-actions">
              {!isOpened ? (
                <button type="button" className="btn btn-primary" onClick={handleUnseal}>
                  <Sparkles size={16} aria-hidden="true" />
                  Unseal Hongbao
                </button>
              ) : (
                <button type="button" className="btn btn-secondary" onClick={handleDrawAnother}>
                  Draw Next Envelope Drop
                </button>
              )}
            </div>
          </div>

          {/* Fire Goat Hacker Badge & Swag Spec */}
          <div className="merch-column">
            {/* Interactive Hacker Lanyard Pass */}
            <div className="badge-showcase">
              <div className="lanyard-strap" aria-hidden="true">
                <span className="lanyard-weave">GENESIS III · 2027</span>
              </div>
              <div className="hacker-pass-card">
                <div className="pass-header">
                  <span className="pass-edition mono-data">PASS // 03</span>
                  <span className="pass-nfc mono-data">μLEARN PRC</span>
                </div>
                <div className="pass-emblem-row">
                  <svg
                    viewBox="0 0 80 80"
                    width="64"
                    height="64"
                    fill="none"
                    aria-hidden="true"
                  >
                    <polygon
                      points="40,4 72,22 72,58 40,76 8,58 8,22"
                      fill="#181010"
                      stroke="#D9A74A"
                      strokeWidth="2"
                    />
                    <path d="M25 26 L16 14 L31 20" fill="#D9A74A" />
                    <path d="M55 26 L64 14 L49 20" fill="#D9A74A" />
                    <polygon
                      points="26,28 40,22 54,28 56,44 40,60 24,44"
                      fill="#C4251C"
                      stroke="#F2CB79"
                      strokeWidth="1.5"
                    />
                    <polygon points="30,36 38,38 36,42 30,40" fill="#FF9E2C" />
                    <polygon points="50,36 42,38 44,42 50,40" fill="#FF9E2C" />
                  </svg>
                  <div>
                    <h3 className="pass-holder-role">All-Hall Hacker Pass</h3>
                    <p className="pass-holder-note">
                      Die-cut matte black acrylic badge with metallic gold Fire Goat foil.
                    </p>
                  </div>
                </div>
                <div className="pass-footer-strip mono-data">
                  <span>FEB 06–07, 2027</span>
                  <span>PROVIDENCE HALL</span>
                </div>
              </div>
            </div>

            {/* Swag Lineup List */}
            <div className="swag-spec-list">
              <div className="swag-item ornate-frame">
                <div className="swag-item-head">
                  <h4>Night-Shift Heavyweight Tee</h4>
                  <span className="swag-tag">Check-in Kit</span>
                </div>
                <p>
                  240 GSM matte black cotton with deep vermilion cyber-lantern back print
                  and reflective gold coordinates.
                </p>
              </div>
              <div className="swag-item ornate-frame">
                <div className="swag-item-head">
                  <h4>Fire Goat Enamel Pin</h4>
                  <span className="swag-tag">Shipped Demo Reward</span>
                </div>
                <p>
                  Hard-enamel geometric ram wearing studio headphones, awarded to every
                  team that submits a working demo on Sunday.
                </p>
                <div className="swag-coins-footer" aria-hidden="true">
                  <LuckyCoinsMotif size={100} />
                  <OctagonFrameMotif size={34} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
