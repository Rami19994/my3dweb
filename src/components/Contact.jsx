import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';
import { usePortfolio } from '../context/PortfolioContext';
import { renderSocialIcon } from '../utils/icons';

const Contact = () => {
  const { settings } = usePortfolio();
  const { contact } = settings;

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cleanPhoneDigits = (contact.phone || '').replace(/[^\d]/g, '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFeedback({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    setSending(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }
      setFeedback({ type: 'success', text: 'Thank you! Your message has been sent successfully.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Could not send message. Please try again.' });
    } finally {
      setSending(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    background: 'rgba(0,0,0,0.3)',
    border: '1px solid var(--glass-border)',
    color: 'white',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'all 0.3s ease',
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">
          {contact.title} <span className="text-gradient">{contact.highlight}</span>
        </h2>
        {contact.subtitle && <p className="section-subtitle">{contact.subtitle}</p>}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4rem',
            marginTop: '3rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ flex: '1 1 360px' }}
          >
            {contact.connectTitle && <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>{contact.connectTitle}</h3>}
            {contact.connectDescription && (
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', whiteSpace: 'pre-line' }}>
                {contact.connectDescription}
              </p>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              {contact.email && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'rgba(0, 240, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-primary)',
                      fontSize: '1.35rem',
                      flexShrink: 0,
                    }}
                  >
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem' }}>{contact.emailLabel || 'Email'}</h4>
                    <a href={`mailto:${contact.email}`} style={{ color: 'var(--text-secondary)' }}>
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}

              {contact.phone && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'rgba(112, 0, 255, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-secondary)',
                      fontSize: '1.45rem',
                      flexShrink: 0,
                    }}
                  >
                    <FaWhatsapp />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem' }}>{contact.phoneLabel || 'WhatsApp'}</h4>
                    <a
                      href={cleanPhoneDigits ? `https://wa.me/${cleanPhoneDigits}` : `tel:${contact.phone}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--text-secondary)', direction: 'ltr', display: 'inline-block' }}
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>
              )}

              {contact.location && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'rgba(0, 240, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-primary)',
                      fontSize: '1.35rem',
                      flexShrink: 0,
                    }}
                  >
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem' }}>{contact.locationLabel || 'Location'}</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>{contact.location}</p>
                  </div>
                </div>
              )}
            </div>

            {Array.isArray(contact.socials) && contact.socials.length > 0 && (
              <>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{contact.socialsTitle || 'Social Profiles'}</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  {contact.socials.map((social, i) => (
                    <a
                      key={social.id || i}
                      href={social.link}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        width: '45px',
                        height: '45px',
                        borderRadius: '50%',
                        background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                        color: 'var(--text-primary)',
                        transition: 'all 0.3s ease',
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = 'var(--accent-primary)';
                        e.currentTarget.style.color = '#000';
                        e.currentTarget.style.boxShadow = '0 0 15px var(--accent-primary)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = 'var(--glass-bg)';
                        e.currentTarget.style.color = 'var(--text-primary)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {renderSocialIcon(social.platform, 20)}
                    </a>
                  ))}
                </div>
              </>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ flex: '1 1 380px' }}
            className="glass-panel"
          >
            <form style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', display: 'flex', flexDirection: 'column', gap: '1.4rem' }} onSubmit={handleSubmit}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {contact.formNameLabel || 'Name'}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={contact.formNamePlaceholder || 'John Doe'}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.border = '1px solid var(--accent-primary)')}
                  onBlur={(e) => (e.target.style.border = '1px solid var(--glass-border)')}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {contact.formEmailLabel || 'Email'}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={contact.formEmailPlaceholder || 'john@example.com'}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.border = '1px solid var(--accent-primary)')}
                  onBlur={(e) => (e.target.style.border = '1px solid var(--glass-border)')}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {contact.formSubjectLabel || 'Subject'}
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder={contact.formSubjectPlaceholder || 'Project Inquiry'}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.border = '1px solid var(--accent-primary)')}
                  onBlur={(e) => (e.target.style.border = '1px solid var(--glass-border)')}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {contact.formMessageLabel || 'Message'}
                </label>
                <textarea
                  rows="5"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={contact.formMessagePlaceholder || 'Hello cosmos4tec, I would like to discuss...'}
                  style={{ ...inputStyle, resize: 'vertical' }}
                  onFocus={(e) => (e.target.style.border = '1px solid var(--accent-primary)')}
                  onBlur={(e) => (e.target.style.border = '1px solid var(--glass-border)')}
                ></textarea>
              </div>

              {feedback && (
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    background: feedback.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    border: `1px solid ${feedback.type === 'success' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
                    color: feedback.type === 'success' ? '#34d399' : '#f87171',
                  }}
                >
                  {feedback.text}
                </div>
              )}

              <button type="submit" disabled={sending} className="btn-primary" style={{ marginTop: '0.5rem', width: '100%', opacity: sending ? 0.7 : 1 }}>
                {sending ? 'Sending...' : contact.formSubmitText || 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
