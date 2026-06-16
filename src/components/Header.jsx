import React, { useState, useEffect } from 'react';

export default function Header({ theme, toggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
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
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo" onClick={(e) => handleLinkClick(e, 'hero')}>
          <span className="logo-rich">RICH</span>
          <span className="logo-sub">AUTO SPA</span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <a href="#prices" className="nav-link" onClick={(e) => handleLinkClick(e, 'prices')}>Прайс</a>
          <a href="#why-us" className="nav-link" onClick={(e) => handleLinkClick(e, 'why-us')}>О нас</a>
          <a href="#vacancies" className="nav-link" onClick={(e) => handleLinkClick(e, 'vacancies')}>Вакансии</a>
          <a href="#contacts" className="nav-link" onClick={(e) => handleLinkClick(e, 'contacts')}>Контакты</a>
        </nav>

        <div className="header-actions">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              // Sun Icon
              <svg className="theme-icon sun" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.364 17.636l-.707.707M18.364 18.364l-.707-.707M6.364 6.364l-.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            ) : (
              // Moon Icon
              <svg className="theme-icon moon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <a href="#prices" className="mobile-nav-link" onClick={(e) => handleLinkClick(e, 'prices')}>Прайс</a>
          <a href="#why-us" className="mobile-nav-link" onClick={(e) => handleLinkClick(e, 'why-us')}>О нас</a>
          <a href="#vacancies" className="mobile-nav-link" onClick={(e) => handleLinkClick(e, 'vacancies')}>Вакансии</a>
          <a href="#contacts" className="mobile-nav-link" onClick={(e) => handleLinkClick(e, 'contacts')}>Контакты</a>
        </nav>
      </div>
    </header>
  );
}
