import React from 'react';
import { useSiteContent } from '../context/PortfolioContext';

const Footer = () => {
  const { settings } = useSiteContent();
  const { site } = settings;

  return (
    <footer
      style={{
        padding: '2rem 0',
        borderTop: '1px solid var(--glass-border)',
        background: 'rgba(5, 5, 5, 0.8)',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
        <a href="#home" dir="ltr" style={{ fontSize: '1.25rem', fontWeight: '800', fontFamily: 'Space Grotesk, Cairo, sans-serif' }}>
          {site.brandPrimary}
          <span className="text-gradient">{site.brandHighlight}</span>
        </a>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center' }}>
          &copy; {new Date().getFullYear()} {site.footerText}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
