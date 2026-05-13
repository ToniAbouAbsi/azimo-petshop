import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Heart,
  MousePointer2,
} from 'lucide-react';
import styles from '../styles/LandingPage.module.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      {/* Decorative Layered Background */}
      <div className={styles.meshGradient} />

      <section className={styles.hero}>
        <div className={styles.mainContainer}>
          <div className={styles.contentLayer}>
            <div className={styles.topRow}>
              <div className={styles.premiumBadge}>
                <Sparkles size={14} />
                <span>Est. 2026</span>
              </div>
            </div>

            <div className={styles.brandTitleArea}>
              <div className={styles.logoWrapper}>
                <img
                  src='https://i.imgur.com/CaClYgr.png'
                  alt='Azimo'
                  className={styles.fluidLogo}
                />
              </div>
              <h1 className={styles.massiveTitle}>
                AZIMO<span>.</span>
              </h1>
            </div>

            <p className={styles.luxurySlogan}>Your Purrfect Choice</p>

            <div className={styles.infoGlass}>
              <p className={styles.bodyText}>
                Curating the world’s finest premium supplies and gourmet treats
                for the extraordinary pets in your life.
              </p>
              <div className={styles.tagline}>
                Because every pet deserves the best.
              </div>
            </div>

            <div className={styles.actionFlex}>
              <button
                className={styles.glowButton}
                onClick={() => navigate('/shop')}
              >
                Explore Shop <ArrowRight size={20} />
              </button>

              <div className={styles.scrollHint}>
                <MousePointer2 size={16} className={styles.mouseIcon} />
                <span>Scroll to Gallery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*
         The GallerySection (Carousel) should be placed here in App.js.
         The CSS below uses a negative margin to pull it UP into the hero space.
      */}
    </div>
  );
};

export default LandingPage;
