import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaPlay, FaImages, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useSiteContent } from '../context/PortfolioContext';
import { isValidUrl, parseVideoSource } from '../utils/media';

function getProjectImages(project) {
  const list = [];
  if (isValidUrl(project.image)) {
    list.push(project.image.trim());
  }
  if (Array.isArray(project.gallery)) {
    for (const item of project.gallery) {
      const url = typeof item === 'string' ? item : item?.url;
      if (isValidUrl(url) && !list.includes(url.trim())) {
        list.push(url.trim());
      }
    }
  }
  return list;
}

function getProjectVideos(project, videoLabel) {
  const list = [];
  const seen = new Set();
  if (isValidUrl(project.video)) {
    const u = project.video.trim();
    seen.add(u);
    list.push({ url: u, title: `${videoLabel} 1` });
  }
  if (Array.isArray(project.videos)) {
    project.videos.forEach((item) => {
      const url = typeof item === 'string' ? item : item?.url;
      const title = (typeof item === 'object' && item?.title) || `${videoLabel} ${list.length + 1}`;
      if (isValidUrl(url) && !seen.has(url.trim())) {
        seen.add(url.trim());
        list.push({ url: url.trim(), title });
      }
    });
  }
  return list;
}

const ProjectCard = ({ project, index, onOpenModal, t }) => {
  const images = getProjectImages(project);
  const videos = getProjectVideos(project, t.video);
  const coverImage = images[0] || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.1 }}
      className="glass-panel"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          height: '220px',
          background: 'rgba(255,255,255,0.02)',
          cursor: videos.length > 0 || images.length > 0 ? 'pointer' : 'default',
        }}
        onClick={() => {
          if (videos.length > 0) {
            onOpenModal({ type: 'videos', videos, index: 0, title: project.title });
          } else if (images.length > 0) {
            onOpenModal({ type: 'gallery', images, index: 0, title: project.title });
          }
        }}
      >
        {coverImage ? (
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            src={coverImage}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
            {project.title}
          </div>
        )}

        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, transparent 50%, var(--bg-color) 100%)',
            pointerEvents: 'none',
          }}
        ></div>

        {/* Media count badges */}
        <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', gap: '6px', zIndex: 2 }}>
          {videos.length > 0 && (
            <span
              style={{
                background: 'rgba(0, 0, 0, 0.72)',
                backdropFilter: 'blur(6px)',
                border: '1px solid rgba(0, 240, 255, 0.4)',
                color: 'var(--accent-primary)',
                padding: '4px 10px',
                borderRadius: '20px',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontWeight: 600,
              }}
            >
              <FaPlay size={10} /> {videos.length}
            </span>
          )}
          {images.length > 1 && (
            <span
              style={{
                background: 'rgba(0, 0, 0, 0.72)',
                backdropFilter: 'blur(6px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#fff',
                padding: '4px 10px',
                borderRadius: '20px',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontWeight: 600,
              }}
            >
              <FaImages size={11} /> {images.length}
            </span>
          )}
        </div>
      </div>

      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>{project.title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', flexGrow: 1, whiteSpace: 'pre-line' }}>
          {project.description}
        </p>

        {(project.client || project.result) && (
          <dl className="project-proof">
            {project.client && (
              <div>
                <dt>{t.client}</dt>
                <dd>{project.client}</dd>
              </div>
            )}
            {project.result && (
              <div>
                <dt>{t.result}</dt>
                <dd>{project.result}</dd>
              </div>
            )}
          </dl>
        )}

        {Array.isArray(project.tags) && project.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {project.tags.map((tag, i) => (
              <span
                key={i}
                style={{
                  fontSize: '0.8rem',
                  padding: '4px 10px',
                  background: 'rgba(0, 240, 255, 0.1)',
                  color: 'var(--accent-primary)',
                  borderRadius: '20px',
                  border: '1px solid rgba(0, 240, 255, 0.2)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: 'auto' }}>
          {videos.length > 0 && (
            <button
              onClick={() => onOpenModal({ type: 'videos', videos, index: 0, title: project.title })}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--accent-primary)',
                fontSize: '0.9rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontFamily: 'inherit',
                fontWeight: 500,
              }}
            >
              <FaPlay size={12} /> {t.videoDemo}{videos.length > 1 ? ` (${videos.length})` : ''}
            </button>
          )}

          {images.length > 1 && (
            <button
              onClick={() => onOpenModal({ type: 'gallery', images, index: 0, title: project.title })}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontFamily: 'inherit',
                fontWeight: 500,
              }}
            >
              <FaImages size={13} /> {t.gallery} ({images.length})
            </button>
          )}

          {isValidUrl(project.iframe) && (
            <button
              onClick={() => onOpenModal({ type: 'iframe', url: project.iframe.trim(), title: project.title })}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--accent-primary)',
                fontSize: '0.9rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                fontFamily: 'inherit',
                fontWeight: 500,
              }}
            >
              <FaExternalLinkAlt size={12} /> {t.tryApp}
            </button>
          )}

          {isValidUrl(project.demo) && (
            <a
              href={project.demo.trim()}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 500 }}
            >
              <FaExternalLinkAlt size={12} /> {t.liveDemo}
            </a>
          )}

          {isValidUrl(project.github) && (
            <a
              href={project.github.trim()}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 500 }}
            >
              <FaGithub /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { settings, projects, t } = useSiteContent();
  const { projectsSection } = settings;
  const [modal, setModal] = useState(null);

  const renderVideoContent = () => {
    const activeVideo = modal.videos[modal.index] || modal.videos[0];
    const parsed = parseVideoSource(activeVideo?.url);
    if (!parsed) return null;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        {modal.videos.length > 1 && (
          <div
            style={{
              display: 'flex',
              gap: '8px',
              padding: '12px 56px',
              background: 'rgba(255,255,255,0.04)',
              borderBottom: '1px solid var(--glass-border)',
              overflowX: 'auto',
            }}
          >
            {modal.videos.map((v, idx) => (
              <button
                key={idx}
                onClick={() => setModal({ ...modal, index: idx })}
                style={{
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: idx === modal.index ? '1px solid var(--accent-primary)' : '1px solid var(--glass-border)',
                  background: idx === modal.index ? 'rgba(0, 240, 255, 0.18)' : 'transparent',
                  color: idx === modal.index ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  whiteSpace: 'nowrap',
                }}
              >
                {v.title || `${t.video} ${idx + 1}`}
              </button>
            ))}
          </div>
        )}
        {parsed.type === 'embed' ? (
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9' }}>
            <iframe
              key={parsed.src}
              src={parsed.src}
              title={activeVideo.title || modal.title}
              style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <video
            key={parsed.src}
            src={parsed.src}
            controls
            autoPlay
            playsInline
            style={{ width: '100%', maxHeight: '80vh', display: 'block', objectFit: 'contain', background: '#000' }}
          />
        )}
      </div>
    );
  };

  const renderGalleryContent = () => {
    const imgs = modal.images;
    const currentIdx = modal.index;
    const prev = () => setModal({ ...modal, index: (currentIdx - 1 + imgs.length) % imgs.length });
    const next = () => setModal({ ...modal, index: (currentIdx + 1) % imgs.length });

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem', position: 'relative' }}>
        <div style={{ position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
          {imgs.length > 1 && (
            <button
              onClick={prev}
              aria-label={t.previous}
              style={{
                position: 'absolute',
                left: '10px',
                background: 'rgba(0,0,0,0.65)',
                border: '1px solid var(--glass-border)',
                color: '#fff',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 5,
              }}
            >
              <FaChevronLeft />
            </button>
          )}

          <img
            src={imgs[currentIdx]}
            alt={`${modal.title} ${currentIdx + 1}`}
            style={{ maxWidth: '100%', maxHeight: '72vh', objectFit: 'contain', borderRadius: '8px' }}
          />

          {imgs.length > 1 && (
            <button
              onClick={next}
              aria-label={t.next}
              style={{
                position: 'absolute',
                right: '10px',
                background: 'rgba(0,0,0,0.65)',
                border: '1px solid var(--glass-border)',
                color: '#fff',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 5,
              }}
            >
              <FaChevronRight />
            </button>
          )}
        </div>

        {imgs.length > 1 && (
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px', overflowX: 'auto', maxWidth: '100%', paddingBottom: '4px' }}>
            {imgs.map((imgUrl, idx) => (
              <img
                key={idx}
                src={imgUrl}
                alt={`Thumb ${idx + 1}`}
                onClick={() => setModal({ ...modal, index: idx })}
                style={{
                  width: '64px',
                  height: '46px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  border: idx === currentIdx ? '2px solid var(--accent-primary)' : '1px solid rgba(255,255,255,0.15)',
                  opacity: idx === currentIdx ? 1 : 0.55,
                }}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">
            {projectsSection.title} <span className="text-gradient">{projectsSection.highlight}</span>
          </h2>
          {projectsSection.subtitle && <p className="section-subtitle">{projectsSection.subtitle}</p>}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2.5rem',
              marginTop: '3rem',
            }}
          >
            {projects.map((project, index) => (
              <ProjectCard key={project.id || index} project={project} index={index} onOpenModal={setModal} t={t} />
            ))}
          </div>
        </div>
      </section>

      {modal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.88)',
            backdropFilter: 'blur(6px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
          onClick={() => setModal(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1100px',
              height: modal.type === 'iframe' ? '85vh' : 'auto',
              background: '#08080c',
              borderRadius: '14px',
              overflow: 'hidden',
              boxShadow: '0 0 50px rgba(0, 240, 255, 0.2)',
              border: '1px solid var(--glass-border)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              aria-label={t.close}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(255, 255, 255, 0.14)',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 20,
                color: 'white',
                transition: 'all 0.25s ease',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'var(--accent-primary)';
                e.currentTarget.style.color = 'black';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.14)';
                e.currentTarget.style.color = 'white';
              }}
            >
              <FaTimes />
            </button>

            {modal.type === 'videos' && renderVideoContent()}
            {modal.type === 'gallery' && renderGalleryContent()}
            {modal.type === 'iframe' && (
              <iframe
                src={modal.url}
                title={modal.title || 'Live Web App Demo'}
                style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
                allow="fullscreen"
              />
            )}
          </motion.div>
        </div>
      )}
    </>
  );
};

export default Projects;
