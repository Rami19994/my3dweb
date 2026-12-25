import React from 'react';
import { useSiteContent } from '../context/PortfolioContext';

// Stays hidden until a real client quote is added from the admin panel.
const Testimonials = () => {
  const { settings } = useSiteContent();
  const { testimonials } = settings;
  const items = testimonials.items.filter((item) => item.text?.trim() && item.name?.trim());
  if (items.length === 0) return null;

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <h2 className="section-title">
          {testimonials.title} <span className="text-gradient">{testimonials.highlight}</span>
        </h2>
        {testimonials.subtitle && <p className="section-subtitle">{testimonials.subtitle}</p>}

        <div className="packages-grid">
          {items.map((item) => (
            <figure key={item.id} className="glass-panel testimonial-card">
              <blockquote dir="auto">{item.text}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                {item.business && <span>{item.business}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
