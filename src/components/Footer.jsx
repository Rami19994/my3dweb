import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      padding: '2rem 0',
      borderTop: '1px solid var(--glass-border)',
      background: 'rgba(5, 5, 5, 0.8)',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <a href="#home" style={{ fontSize: '1.2rem', fontWeight: '800', fontFamily: 'Space Grotesk' }}>
          Rami<span className="text-gradient">.dev</span>
        </a>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center' }}>
          &copy; {new Date().getFullYear()} Rami. All rights reserved. <br />

        </p>
      </div>
    </footer>
  );
};

export default Footer;
