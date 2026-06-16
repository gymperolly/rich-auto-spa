import React from 'react';

export default function Hero() {
  const handleScrollToContacts = (e) => {
    e.preventDefault();
    const contactsSection = document.getElementById('contacts');
    if (contactsSection) {
      const headerOffset = 80;
      const elementPosition = contactsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg"></div>
      <div className="hero-glow-orb orb-1"></div>
      <div className="hero-glow-orb orb-2"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-title-rich">RICH</span> Auto Spa
            <span className="title-underline"></span>
          </h1>
          
          <p className="hero-subtitle">
            Профессиональный уход за вашим автомобилем
          </p>
          
          <a 
            href="#contacts" 
            onClick={handleScrollToContacts}
            className="hero-cta-btn"
          >
            Записаться
          </a>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="scroll-indicator" onClick={handleScrollToContacts}>
        <span className="scroll-mouse">
          <span className="scroll-wheel"></span>
        </span>
        <span className="scroll-text">Листайте вниз</span>
      </div>
    </section>
  );
}
