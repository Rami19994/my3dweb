import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useSiteContent } from '../context/PortfolioContext';

const Navbar = () => {
  const { settings, lang, setLang, t } = useSiteContent();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: settings.navbar.home },
    { id: 'skills', label: settings.navbar.skills },
    { id: 'projects', label: settings.navbar.projects },
    { id: 'packages', label: settings.navbar.packages },
    { id: 'about', label: settings.navbar.about },
    { id: 'contact', label: settings.navbar.contact },
  ];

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
        background: scrolled || mobileOpen ? 'rgba(10, 10, 15, 0.85)' : 'transparent',
        backdropFilter: scrolled || mobileOpen ? 'blur(14px)' : 'none',
        borderBottom: scrolled || mobileOpen ? '1px solid var(--glass-border)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <a
          href="#home"
          style={{
            fontSize: '1.5rem',
            fontWeight: '800',
            fontFamily: 'Space Grotesk, Cairo, sans-serif',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
          }}
        >
          {settings.site.logoUrl && (
            <img
              src={settings.site.logoUrl}
              alt={settings.site.brandPrimary}
              style={{ width: '36px', height: '36px', borderRadius: '8px', objectFit: 'cover' }}
            />
          )}
          <span dir="ltr">
            {settings.site.brandPrimary}
            <span className="text-gradient">{settings.site.brandHighlight}</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                style={{
                  fontSize: '0.95rem',
                  fontWeight: '500',
                  color: 'var(--text-secondary)',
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
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            type="button"
            className="lang-toggle"
            lang={lang === 'ar' ? 'en' : 'ar'}
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          >
            {lang === 'ar' ? 'English' : 'العربية'}
          </button>

        {/* Mobile Toggle */}
        <button
          className="mobile-nav-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={t.toggleMenu}
          aria-expanded={mobileOpen}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: 'var(--text-primary)',
            fontSize: '1.4rem',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'var(--nav-height)',
            left: 0,
            width: '100%',
            background: 'rgba(8, 8, 12, 0.96)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid var(--glass-border)',
            padding: '1.5rem 24px',
          }}
        >
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  style={{ fontSize: '1.05rem', fontWeight: '500', color: 'var(--text-primary)', display: 'block' }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
