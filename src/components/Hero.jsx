import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../portfolioData';

const Hero = () => {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 'var(--nav-height)' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>

        <motion.div
          style={{ flex: '1 1 500px', paddingRight: '2rem' }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.p 
            style={{ color: 'var(--accent-primary)', fontFamily: 'Space Grotesk', fontWeight: '600', marginBottom: '1rem', letterSpacing: '2px' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          >
            {portfolioData.hero.title}
          </motion.p>

          <h1 style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', marginBottom: '1rem' }}>
            Hi, I'm <br /><span className="text-gradient">{portfolioData.hero.name}</span>
          </h1>

          <h2 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.8' }}>
            {portfolioData.hero.subtitle}
          </h2>

          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
            {portfolioData.hero.description}
          </p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#contact" className="btn-primary">
              Let's Talk
            </a>
            <a href="#projects" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--text-secondary)' }}>
              View Work
            </a>
          </div>
        </motion.div>

        <motion.div
          style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center', position: 'relative' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Profile Image Placeholder with Glowing Effect */}
          <div style={{
            width: '350px',
            height: '350px',
            borderRadius: '50%',
            background: 'var(--glass-bg)',
            border: '2px solid rgba(0, 240, 255, 0.3)',
            boxShadow: '0 0 40px rgba(112, 0, 255, 0.4), inset 0 0 20px rgba(0, 240, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* The user can replace the src below with their actual image */}
            <img
              src={portfolioData.hero.profileImage}
              alt={portfolioData.hero.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
            />
            {/* Overlay Gradient for blending */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, width: '100%', height: '100%',
              background: 'linear-gradient(to top, var(--bg-color) 0%, transparent 50%)',
              pointerEvents: 'none'
            }}></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
