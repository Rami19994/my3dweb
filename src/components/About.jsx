import React from 'react';
import { motion } from 'framer-motion';
import { useSiteContent } from '../context/PortfolioContext';

const About = () => {
  const { settings } = useSiteContent();
  const { about } = settings;

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">
            {about.title} <span className="text-gradient">{about.highlight}</span>
          </h2>
          {about.subtitle && <p className="section-subtitle">{about.subtitle}</p>}

          <div className="glass-panel" style={{ padding: 'clamp(1.75rem, 4vw, 3rem)', maxWidth: '800px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--accent-primary)', filter: 'blur(80px)', opacity: 0.2, zIndex: 0 }}></div>
            <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '150px', height: '150px', background: 'var(--accent-secondary)', filter: 'blur(80px)', opacity: 0.2, zIndex: 0 }}></div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              {(about.paragraphs || []).map((para, index) => (
                <p
                  key={index}
                  style={{
                    fontSize: '1.1rem',
                    marginBottom: index === about.paragraphs.length - 1 ? '0' : '1.5rem',
                    color: 'var(--text-secondary)',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
