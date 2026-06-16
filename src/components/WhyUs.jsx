import React from 'react';

export default function WhyUs() {
  const items = [
    {
      title: 'Профессиональное оборудование',
      desc: 'Используем передовые технологии бесконтактной мойки, премиальную автохимию Koch-Chemie и деликатное сушильное оборудование.',
      delayClass: 'delay-1',
      icon: (
        <svg className="why-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: 'Быстро и качественно',
      desc: 'Команда сертифицированных специалистов и отлаженные процессы мойки позволяют сберечь ваше время без потери в деталях.',
      delayClass: 'delay-2',
      icon: (
        <svg className="why-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: 'Работаем без выходных',
      desc: 'Открыты для вас каждый день с 8:00 до 22:00. Готовы вернуть сияние вашему автомобилю в любое удобное для вас время.',
      delayClass: 'delay-3',
      icon: (
        <svg className="why-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section id="why-us" className="section why-section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">ПОЧЕМУ МЫ</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Мы вывели уход за автомобилем на уровень искусства. Каждый элемент нашей работы подчинен стремлению к совершенству.
          </p>
        </div>

        <div className="why-grid">
          {items.map((item, index) => (
            <div key={index} className={`why-item reveal ${item.delayClass}`}>
              <div className="why-icon-wrapper">
                {item.icon}
              </div>
              <h3 className="why-item-title">{item.title}</h3>
              <p className="why-item-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
