import React from 'react';

export default function Vacancies() {
  const jobs = [
    {
      role: 'Администратор',
      phone: '8 705 777 9540',
      telLink: 'tel:+77057779540',
      reqs: ['Опыт работы в сфере автоуслуг', 'Организованность и вежливость', 'Контроль качества обслуживания'],
      delayClass: 'delay-1'
    },
    {
      role: 'Мойщик / Детейлер',
      phone: '8 700 561 8858',
      telLink: 'tel:+77005618858',
      reqs: ['Знание технологий мойки и детейлинга', 'Аккуратность и ответственность', 'Желание зарабатывать'],
      delayClass: 'delay-2'
    }
  ];

  return (
    <section id="vacancies" className="section vacancies-section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">ВАКАНСИИ</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Мы расширяем нашу команду и ищем профессионалов, влюбленных в автомобили так же, как и мы.
          </p>
        </div>

        <div className="vacancies-grid">
          {jobs.map((job, index) => (
            <div key={index} className={`vacancy-card reveal ${job.delayClass}`}>
              <h3 className="vacancy-role">{job.role}</h3>
              <ul className="vacancy-reqs">
                {job.reqs.map((req, idx) => (
                  <li key={idx} className="vacancy-req-item">
                    <span className="vacancy-req-bullet">•</span> {req}
                  </li>
                ))}
              </ul>
              <div className="vacancy-contact">
                <span className="vacancy-contact-label">Связаться с нами:</span>
                <a href={job.telLink} className="vacancy-phone-link">
                  <svg className="vacancy-phone-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {job.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
