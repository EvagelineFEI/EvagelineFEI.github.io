import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { AboutCard } from '../components/AboutCard';
import { VineSection } from '../components/VineSection';
import { PressedFlowerBackdrop } from '../components/PressedFlowerBackdrop';
import { HomeFunDock } from '../components/HomeFunDock';
import { HomeFeedSection } from '../components/HomeFeedSection';
import { computeDesktopMetrics, HomeMorphStage } from '../components/HomeMorphStage';
import { PROFILE } from '../data/about';
import { assetUrl } from '../utils/assetUrl';
import { useLang } from '../i18n/LanguageContext';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLang();

  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1366,
    h: typeof window !== 'undefined' ? window.innerHeight : 860,
  }));
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
      });
    };
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const isDesktopMorph = viewport.w >= 960;
  const metrics = useMemo(
    () => computeDesktopMetrics(viewport.w, viewport.h),
    [viewport.w, viewport.h]
  );

  const morphProgress = isDesktopMorph
    ? Math.max(0, Math.min(1, scrollY / metrics.morphDistance))
    : 0;

  const scrollToFeed = () => {
    if (isDesktopMorph) {
      window.scrollTo({ top: Math.max(metrics.morphDistance + 24, viewport.h - 68), behavior: 'smooth' });
    } else {
      document.getElementById('chronological-feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-shell">
      {/* Handmade pressed-flower paper-lantern backdrop (pansies + chamomile + warm buttercup + hydrangeas + ferns) */}
      <PressedFlowerBackdrop variant="home" />

      {/* Ambient sunlit afternoon dappled window leaf shadows */}
      <div className="sunlit-dapple-layer" aria-hidden="true">
        <svg className="sunlit-dapple-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <g fill="#4A5240">
            <path d="M1220,-40 C1160,60 1090,150 980,220 C1070,210 1165,160 1245,80 C1210,175 1130,255 1045,305 C1150,290 1265,220 1340,125 C1325,220 1265,305 1190,365 C1295,335 1390,245 1470,130 L1470,-40 Z" />
            <path d="M-40,620 C55,645 140,695 215,765 C125,755 45,730 -40,685 Z" />
            <path d="M-20,730 C85,745 190,805 280,910 L-40,910 Z" />
            <path d="M-60,110 L360,-40 L430,-40 L-60,185 Z" opacity="0.45" />
          </g>
        </svg>
      </div>

      {/* Right-column enlarged linen-seal gift-ribbon buttons */}
      <HomeFunDock />

      <TopBar />

      {isDesktopMorph ? (
        <>
          {/* DESKTOP CONTINUOUS SCROLL-DRIVEN MORPH CHOREOGRAPHY */}
          <HomeMorphStage
            progress={morphProgress}
            viewport={viewport}
            metrics={metrics}
            onScrollToFeed={scrollToFeed}
            onScrollToTop={scrollToTop}
          />
          {/* Scroll runway keeps the feed cleanly below the first screen at scrollY=0, gliding in smoothly as p -> 1 */}
          <div style={{ height: Math.max(viewport.h - 48, metrics.morphDistance + 200) }} aria-hidden="true" />
        </>
      ) : (
        /* MOBILE / TABLET CLEAN STACKED HERO */
        <div className="home-hero-stage">
          <section className="home-top-40" aria-label={t('个人名片区', 'Profile Hero')}>
            <div className="home-hero-grid">
              <div className="polaroid-wrap">
                <div
                  className="polaroid-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate('/about')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate('/about');
                    }
                  }}
                >
                  <div className="washi-tape" aria-hidden="true" />
                  <div className="polaroid-photo-frame">
                    <img src={assetUrl(PROFILE.avatar)} alt={PROFILE.nameEn} />
                  </div>
                  <div className="polaroid-caption">
                    <span>{t('俞菲 · 清水湾', 'Yufei · HKUST')}</span>
                  </div>
                </div>
              </div>
              <AboutCard />
            </div>
          </section>
          <VineSection />
        </div>
      )}

      {/* Chronological Paginated Article Feed (sits cleanly to the right of the dynamically docked sidebar on desktop) */}
      <HomeFeedSection
        isDesktopMorph={isDesktopMorph}
        metrics={metrics}
        onBackToTop={scrollToTop}
      />
    </div>
  );
};
