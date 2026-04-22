import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../portfolioData';


const SkillCard = ({ title, icon, desc, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -10, 
        rotateX: 10, 
        rotateY: -10,
        boxShadow: '0 15px 30px rgba(0, 240, 255, 0.2)'
      }}
      className="glass-panel"
      style={{
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '1rem',
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
      }}
    >
      <div style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', transform: 'translateZ(30px)' }}>
        {icon}
      </div>
      <h3 style={{ fontSize: '1.2rem', transform: 'translateZ(20px)' }}>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transform: 'translateZ(10px)' }}>{desc}</p>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">{portfolioData.skills.title} <span className="text-gradient">{portfolioData.skills.highlight}</span></h2>
        <p className="section-subtitle">{portfolioData.skills.subtitle}</p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          marginTop: '3rem'
        }}>
          {portfolioData.skills.items.map((skill, index) => (
            <SkillCard key={index} {...skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
