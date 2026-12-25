import React from 'react';
import { motion } from 'framer-motion';
import { useSiteContent } from '../context/PortfolioContext';
import { isValidUrl } from '../utils/media';

const Hero = () => {
  const { settings, lang } = useSiteContent();
  const { hero } = settings;

  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 'var(--nav-height)' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '2rem' }}>
        <motion.div
          style={{ flex: '1 1 500px' }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {hero.badge && (
            <motion.p
              style={{ color: 'var(--accent-primary)', fontFamily: 'Space Grotesk, Cairo, sans-serif', fontWeight: '600', marginBottom: '1rem', letterSpacing: lang === 'ar' ? 'normal' : '2px' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {hero.badge}
            </motion.p>
          )}

          <h1 style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)', marginBottom: '1rem' }}>
            {hero.greeting && (
              <>
                {hero.greeting} <br />
              </>
            )}
            <span className="text-gradient">{hero.name}</span>
          </h1>

          {hero.subtitle && (
            <h2 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.8' }}>
              {hero.subtitle}
            </h2>
          )}

          {hero.description && (
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px', whiteSpace: 'pre-line' }}>
              {hero.description}
            </p>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {hero.primaryBtnText && (
              <a href={hero.primaryBtnLink || '#contact'} className="btn-primary">
                {hero.primaryBtnText}
              </a>
            )}
            {hero.secondaryBtnText && (
              <a
                href={hero.secondaryBtnLink || '#projects'}
                className="btn-primary"
                style={{ background: 'transparent', border: '1px solid var(--text-secondary)' }}
              >
                {hero.secondaryBtnText}
              </a>
            )}
          </div>
        </motion.div>

        {isValidUrl(hero.profileImage) && (
          <motion.div
            style={{ flex: '1 1 360px', display: 'flex', justifyContent: 'center', position: 'relative' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div
              style={{
                width: 'min(350px, 82vw)',
                height: 'min(350px, 82vw)',
                borderRadius: '50%',
                background: 'var(--glass-bg)',
                border: '2px solid rgba(0, 240, 255, 0.3)',
                boxShadow: '0 0 40px rgba(112, 0, 255, 0.4), inset 0 0 20px rgba(0, 240, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <img
                src={hero.profileImage}
                alt={hero.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.88 }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(to top, var(--bg-color) 0%, transparent 50%)',
                  pointerEvents: 'none',
                }}
              ></div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Hero;
