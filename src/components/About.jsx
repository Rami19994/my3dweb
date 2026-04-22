import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../portfolioData';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">{portfolioData.about.title} <span className="text-gradient">Me</span></h2>
          <p className="section-subtitle">{portfolioData.about.subtitle}</p>
          
          <div className="glass-panel" style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--accent-primary)', filter: 'blur(80px)', opacity: 0.2, zIndex: 0 }}></div>
            <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '150px', height: '150px', background: 'var(--accent-secondary)', filter: 'blur(80px)', opacity: 0.2, zIndex: 0 }}></div>
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              {portfolioData.about.paragraphs.map((para, index) => (
                <p key={index} style={{ fontSize: '1.1rem', marginBottom: index === portfolioData.about.paragraphs.length - 1 ? '0' : '1.5rem', color: 'var(--text-secondary)' }}>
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
