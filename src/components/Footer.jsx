import React from 'react';

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#" className="logo" onClick={handleScrollToTop}>
            <span className="logo-rich">RICH</span>
            <span className="logo-sub">AUTO SPA</span>
          </a>
          <p className="footer-tagline">Премиальный детейлинг и мойка в Павлодаре</p>
        </div>
        
        <div className="footer-links">
          <a href="#prices" className="footer-link" onClick={(e) => handleLinkClick(e, 'prices')}>Прайс</a>
          <a href="#why-us" className="footer-link" onClick={(e) => handleLinkClick(e, 'why-us')}>О нас</a>
          <a href="#vacancies" className="footer-link" onClick={(e) => handleLinkClick(e, 'vacancies')}>Вакансии</a>
          <a href="#contacts" className="footer-link" onClick={(e) => handleLinkClick(e, 'contacts')}>Контакты</a>
        </div>
        
        <div className="footer-bottom">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} RICH Auto Spa. Все права защищены.
          </span>
          <span className="footer-developer">
            Designed for Excellence
          </span>
        </div>
      </div>
    </footer>
  );
}
