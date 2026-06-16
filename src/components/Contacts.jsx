import React from 'react';

export default function Contacts() {
  return (
    <section id="contacts" className="section contacts-section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">КОНТАКТЫ</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Мы находимся в самом сердце Павлодара. Запишитесь заранее или приезжайте в любое удобное для вас время.
          </p>
        </div>

        <div className="contacts-grid">
          {/* Info Side */}
          <div className="contacts-info reveal delay-1">
            <div className="contact-card">
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <svg className="contact-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Телефон для записи</span>
                  <a href="tel:+77057779540" className="contact-value phone-value">
                    8 705 777 9540
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <svg className="contact-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Наш адрес</span>
                  <address className="contact-value">
                    ул. Ломова 162/18, Павлодар
                  </address>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <svg className="contact-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Режим работы</span>
                  <span className="contact-value">
                    Ежедневно с 8:00 до 22:00
                  </span>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <div className="whatsapp-cta-wrapper">
              <a 
                href="https://wa.me/77057779540" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="whatsapp-btn"
              >
                <svg className="whatsapp-icon-svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>Написать в WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Map Side */}
          <div className="contacts-map reveal delay-2">
            <div className="map-container-inner">
              <iframe 
                title="RICH Auto Spa Location"
                src="https://yandex.ru/map-widget/v1/?ll=76.969192%2C52.269492&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCgoxNTIzMDM5OTM0Ek_QmtCw0LfQsNGF0YHRgtCw0L0sINCf0LDQstC70L7QtNCw0YAsINC_0L7RgdGR0LvQvtC6INCc0LXRgtCw0LvQu9GD0YDQsywg0JvQvtC80L7QstCwLCDQutC-0L3RgdC10YDRstGLIiwKDXRFF0IV-k9pQg%3D%3D&z=16"
                width="100%" 
                height="100%" 
                frameBorder="0" 
                allowFullScreen={true}
                className="yandex-map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
