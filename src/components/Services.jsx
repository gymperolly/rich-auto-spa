import React from 'react';

export default function Services() {
  const cards = [
    {
      title: 'СЕДАН',
      desc: 'Кузов + Салон',
      price: '4 500 ₸',
      features: [
        'Бесконтактная мойка кузова',
        'Влажная уборка салона',
        'Пылесос сидений и ковриков',
        'Очистка стекол изнутри',
        'Чернение резины'
      ],
      delayClass: 'delay-1'
    },
    {
      title: 'КРОССОВЕР',
      desc: 'Кузов + Салон',
      price: '5 500 ₸',
      features: [
        'Бесконтактная мойка кузова',
        'Деликатная чистка салона',
        'Пылесос и чистка багажника',
        'Удаление дорожного налета',
        'Чернение резины премиум'
      ],
      delayClass: 'delay-2',
      isPopular: true
    },
    {
      title: 'ДЖИП',
      desc: 'Кузов + Салон',
      price: '6 500 ₸',
      features: [
        'Бесконтактная мойка кузова',
        'Глубокая уборка салона',
        'Пылесос и влажная чистка',
        'Кондиционер кожи / пластика',
        'Чернение резины гидрофоб'
      ],
      delayClass: 'delay-3'
    }
  ];

  return (
    <section id="prices" className="section services-section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">ПРАЙС-ЛИСТ</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Выберите оптимальный класс для вашего автомобиля. Мы гарантируем бескомпромиссный блеск и идеальную чистоту.
          </p>
        </div>

        <div className="prices-grid">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className={`price-card reveal ${card.delayClass} ${card.isPopular ? 'popular' : ''}`}
            >
              {card.isPopular && <div className="popular-badge">Популярно</div>}
              
              <div className="card-top-accent"></div>
              
              <div className="card-header">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-desc">{card.desc}</p>
              </div>
              
              <div className="card-price-container">
                <span className="card-price">{card.price}</span>
              </div>
              
              <ul className="card-features">
                {card.features.map((feature, idx) => (
                  <li key={idx} className="card-feature-item">
                    <svg className="feature-check-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a href="#contacts" className="card-btn">
                Заказать мойку
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
