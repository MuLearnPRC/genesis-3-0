import React, { useEffect } from 'react';
import { ArrowLeft, Compass, ExternalLink } from 'lucide-react';
import { EVENT_CONFIG } from '../config/event';
import { isPlainLeftClick } from '../utils/isPlainLeftClick';
import { GroovyBackground } from '../components/retro/GroovyBackground';
import { GenesisWordmark } from '../components/retro/GenesisWordmark';
import { MuLearnMark } from '../components/retro/MuLearnMark';
import { RetroPanel } from '../components/retro/RetroPanel';
import { RetroButton } from '../components/retro/RetroUI';
import { GroovyFlower, SparkleStar4, SpinningStamp } from '../components/retro/GroovyMotifs';
import './NotFoundPage.css';

interface NotFoundPageProps {
  pathname: string;
  onNavigateHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ pathname, onNavigateHome }) => {
  useEffect(() => {
    document.title = '404: Page Not Found | GENESIS 3.0';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <main className="notfound-page">
      <GroovyBackground variant="hero" className="notfound-groovy-bg">
        <div className="container notfound-container">
          <div className="groovy-sticker-pos hide-mobile notfound-flower">
            <GroovyFlower petalTone="pink" centerTone="yellow" size={86} spin />
          </div>
          <div className="groovy-sticker-pos hide-mobile notfound-stamp">
            <SpinningStamp
              idSuffix="404"
              tone="yellow"
              size={116}
              centerLabel="404"
              text="OFF THE MAP • GENESIS 3.0 • BACK TO HOME • "
            />
          </div>
          <div className="groovy-sticker-pos hide-mobile notfound-spark">
            <SparkleStar4 tone="cream" size={44} />
          </div>

          <header className="notfound-topbar">
            <a
              href="/"
              className="notfound-home-wordmark"
              aria-label="GENESIS 3.0 Home"
              onClick={(e) => {
                if (!isPlainLeftClick(e)) return;
                e.preventDefault();
                onNavigateHome();
              }}
            >
              <GenesisWordmark compact showBurst={false} showMeshInside={false} fill="#F0440D" />
            </a>
            <MuLearnMark tone="white" />
          </header>

          <div className="notfound-stage">
            <RetroPanel
              tabText="Oops!"
              showOrnaments
              className="notfound-panel"
              innerClassName="notfound-panel-inner"
            >
              <div className="notfound-code" aria-hidden="true">404</div>
              <h1 className="poster-headline-blue notfound-title">
                Off the Track!
              </h1>
              <p className="notfound-copy">
                Looks like this route took a detour before the briefing. We couldn&apos;t find{' '}
                <code className="notfound-path mono-data">{pathname}</code> on{' '}
                <strong>{EVENT_CONFIG.fullName}</strong>.
              </p>

              <div className="notfound-actions">
                <RetroButton
                  href="/"
                  tone="orange"
                  size="lg"
                  onClick={(e) => {
                    if (!isPlainLeftClick(e)) return;
                    e.preventDefault();
                    onNavigateHome();
                  }}
                >
                  <ArrowLeft size={18} strokeWidth={2.8} aria-hidden="true" />
                  <span>Back to Home</span>
                </RetroButton>
                <RetroButton
                  href={EVENT_CONFIG.makemypassUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="yellow"
                  size="lg"
                >
                  <Compass size={18} strokeWidth={2.8} aria-hidden="true" />
                  <span>Register Now</span>
                  <ExternalLink size={16} strokeWidth={2.8} aria-hidden="true" />
                </RetroButton>
              </div>

              <p className="notfound-help mono-data">
                Support:{' '}
                <a href={`mailto:${EVENT_CONFIG.email}`}>{EVENT_CONFIG.email}</a>
              </p>
            </RetroPanel>
          </div>
        </div>
      </GroovyBackground>
    </main>
  );
};
