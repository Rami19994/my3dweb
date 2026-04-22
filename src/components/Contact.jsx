import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../portfolioData';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">{portfolioData.contact.title} <span className="text-gradient">{portfolioData.contact.highlight}</span></h2>
        <p className="section-subtitle">{portfolioData.contact.subtitle}</p>
        
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '4rem',
          marginTop: '3rem'
        }}>
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ flex: '1 1 400px' }}
          >
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>Let's Connect</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              I'm currently available for new opportunities. Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(0, 240, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)', fontSize: '1.5rem' }}>
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"></path></svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem' }}>Email</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>{portfolioData.contact.email}</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(112, 0, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-secondary)', fontSize: '1.5rem' }}>
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem' }}>WhatsApp</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>{portfolioData.contact.phone}</p>
                </div>
              </div>
            </div>
            
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Social Profiles</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {portfolioData.contact.socials.map((social, i) => (
                <a key={i} href={social.link} style={{
                  width: '45px', height: '45px', borderRadius: '50%',
                  background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem', color: 'var(--text-primary)',
                  transition: 'all 0.3s ease'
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
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ flex: '1 1 400px' }}
            className="glass-panel"
          >
            <form style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Name</label>
                <input type="text" placeholder="John Doe" style={{
                  width: '100%', padding: '12px 16px', borderRadius: '8px',
                  background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)',
                  color: 'white', fontFamily: 'Inter', outline: 'none', transition: 'all 0.3s ease'
                }} 
                onFocus={(e) => e.target.style.border = '1px solid var(--accent-primary)'}
                onBlur={(e) => e.target.style.border = '1px solid var(--glass-border)'}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email</label>
                <input type="email" placeholder="john@example.com" style={{
                  width: '100%', padding: '12px 16px', borderRadius: '8px',
                  background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)',
                  color: 'white', fontFamily: 'Inter', outline: 'none', transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.border = '1px solid var(--accent-primary)'}
                onBlur={(e) => e.target.style.border = '1px solid var(--glass-border)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Subject</label>
                <input type="text" placeholder="Project Inquiry" style={{
                  width: '100%', padding: '12px 16px', borderRadius: '8px',
                  background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)',
                  color: 'white', fontFamily: 'Inter', outline: 'none', transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.border = '1px solid var(--accent-primary)'}
                onBlur={(e) => e.target.style.border = '1px solid var(--glass-border)'}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Message</label>
                <textarea rows="5" placeholder="Hello Rami, I would like to discuss..." style={{
                  width: '100%', padding: '12px 16px', borderRadius: '8px',
                  background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)',
                  color: 'white', fontFamily: 'Inter', outline: 'none', transition: 'all 0.3s ease',
                  resize: 'vertical'
                }}
                onFocus={(e) => e.target.style.border = '1px solid var(--accent-primary)'}
                onBlur={(e) => e.target.style.border = '1px solid var(--glass-border)'}
                ></textarea>
              </div>
              
              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                Send Message
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
