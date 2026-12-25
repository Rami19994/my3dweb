import React from 'react';
import { FaCheck, FaWhatsapp } from 'react-icons/fa';
import { useSiteContent } from '../context/PortfolioContext';
import { whatsappLink } from '../utils/whatsapp';

const Packages = () => {
  const { settings, lang, t } = useSiteContent();
  const { packages, contact } = settings;
  if (packages.items.length === 0) return null;

  return (
    <section id="packages" className="section">
      <div className="container">
        <h2 className="section-title">
          {packages.title} <span className="text-gradient">{packages.highlight}</span>
        </h2>
        {packages.subtitle && <p className="section-subtitle">{packages.subtitle}</p>}

        <div className="packages-grid">
          {packages.items.map((item) => {
            const name = (lang === 'ar' && item.name_ar) || item.name || item.name_ar;
            const features = (lang === 'ar' && item.features_ar?.length ? item.features_ar : item.features) || [];
            return (
              <article key={item.id} className={`glass-panel package-card${item.featured ? ' featured' : ''}`}>
                {item.featured && <p className="package-flag">{t.mostRequested}</p>}
                <h3>{name}</h3>
                {item.price ? (
                  <p className="package-price">
                    <small>{t.startsFrom}</small> <bdi>{item.price}</bdi>
                  </p>
                ) : (
                  <p className="package-price unset">{t.askPrice}</p>
                )}
                <ul>
                  {features.filter(Boolean).map((feature, i) => (
                    <li key={i}>
                      <FaCheck size={13} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="btn-primary"
                  href={whatsappLink(contact.phone, `${t.packageMessage} ${name}`) || '#contact'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp /> {t.orderPackage}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Packages;
