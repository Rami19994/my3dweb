import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled ? 'var(--glass-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <a href="#home" style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: 'Space Grotesk' }}>
          Rami<span className="text-gradient">.dev</span>
        </a>
        <ul style={{ display: 'flex', gap: '2rem' }}>
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <li key={item}>
              <a 
                href={`#${item.toLowerCase()}`} 
                style={{ 
                  fontSize: '0.9rem', 
                  fontWeight: '500',
                  color: 'var(--text-secondary)'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = 'var(--text-primary)';
                  e.target.style.textShadow = 'var(--glass-glow)';
                }}
                onMouseOut={(e) => {
                  e.target.style.color = 'var(--text-secondary)';
                  e.target.style.textShadow = 'none';
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
