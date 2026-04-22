import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import { portfolioData } from '../portfolioData';


const ProjectCard = ({ project, index, onOpenMedia }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="glass-panel"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', height: '220px' }}>
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={project.image} 
          alt={project.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(to bottom, transparent 50%, var(--bg-color) 100%)',
          pointerEvents: 'none'
        }}></div>
      </div>
      
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{project.title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', flexGrow: 1 }}>
          {project.description}
        </p>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {project.tags.map((tag, i) => (
            <span key={i} style={{ 
              fontSize: '0.8rem', 
              padding: '4px 10px', 
              background: 'rgba(0, 240, 255, 0.1)', 
              color: 'var(--accent-primary)',
              borderRadius: '20px',
              border: '1px solid rgba(0, 240, 255, 0.2)'
            }}>
              {tag}
            </span>
          ))}
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
              <FaGithub /> GitHub
            </a>
          )}
          {project.video ? (
            <button onClick={() => onOpenMedia({ type: 'video', url: project.video })} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)', fontSize: '0.9rem', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'Inter' }}>
              <FaExternalLinkAlt /> Live Video Demo
            </button>
          ) : project.iframe ? (
            <button onClick={() => onOpenMedia({ type: 'iframe', url: project.iframe })} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)', fontSize: '0.9rem', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'Inter' }}>
              <FaExternalLinkAlt /> Try Web App Live
            </button>
          ) : project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)', fontSize: '0.9rem' }}>
              <FaExternalLinkAlt /> External Demo
            </a>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [activeMedia, setActiveMedia] = useState(null);

  return (
    <>
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">{portfolioData.projects.title} <span className="text-gradient">{portfolioData.projects.highlight}</span></h2>
          <p className="section-subtitle">{portfolioData.projects.subtitle}</p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            marginTop: '3rem'
          }}>
            {portfolioData.projects.items.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} onOpenMedia={setActiveMedia} />
            ))}
          </div>
        </div>
      </section>

      {/* Media Modal (Video or Iframe) */}
      {activeMedia && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(5px)', zIndex: 1000, 
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={() => setActiveMedia(null)}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            style={{ 
              position: 'relative', width: '90%', maxWidth: '1200px', height: activeMedia.type === 'iframe' ? '85vh' : 'auto',
              background: '#000', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 0 50px rgba(0, 240, 255, 0.2)', border: '1px solid var(--glass-border)' 
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setActiveMedia(null)} style={{
              position: 'absolute', top: '15px', right: '15px', background: 'rgba(255, 255, 255, 0.1)', border: 'none',
              borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', 
              cursor: 'pointer', zIndex: 10, color: 'white', transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-primary)'; e.currentTarget.style.color = 'black'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.color = 'white'; }}
            >
              <FaTimes />
            </button>
            
            {activeMedia.type === 'video' ? (
              <video src={activeMedia.url} controls autoPlay style={{ width: '100%', maxHeight: '85vh', display: 'block', objectFit: 'contain' }} />
            ) : (
              <iframe src={activeMedia.url} title="Live Web App Demo" style={{ width: '100%', height: '100%', border: 'none', display: 'block' }} allow="fullscreen" />
            )}
            
          </motion.div>
        </div>
      )}
    </>
  );
};

export default Projects;
