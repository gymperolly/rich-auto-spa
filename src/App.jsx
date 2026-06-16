import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Vacancies from './components/Vacancies';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import useIntersectionObserver from './hooks/useIntersectionObserver';

export default function App() {
  const [theme, setTheme] = useState('dark');

  // Initialize intersection observer for scroll reveal animations
  useIntersectionObserver();

  // Sync theme with HTML data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-wrapper">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Vacancies />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
