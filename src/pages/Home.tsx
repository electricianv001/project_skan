import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DatabaseIcon, ChartIcon, GlobalIcon } from '../assets/WhyIcons';
import styles from './Home.module.css';

const WHY_CARDS: Array<{ iconSrc?: string; Icon?: React.FC; title: string }> = [
  { iconSrc: '/why-icon-speed.png',  title: 'Высокая и оперативная скорость обработки заявки' },
  { Icon: DatabaseIcon,              title: 'Огромная комплексная база данных, обеспечивающая объективный ответ на запрос' },
  { iconSrc: '/why-icon-shield.png', title: 'Защита конфиденциальных сведений, не подлежащих разглашению по федеральному законодательству' },
  { iconSrc: '/why-icon-search.png', title: 'Высокая точность поиска публикаций по ИНН компании' },
  { Icon: ChartIcon,                 title: 'Детальная аналитика по каждой публикации с оценкой риска' },
  { Icon: GlobalIcon,                title: 'Доступность сервиса с любого устройства в любой точке мира' },
];

const RATES = [
  {
    id: 'beginner',
    name: 'Beginner',
    subtitle: 'Для небольшого исследования',
    price: '799 ₽',
    oldPrice: '1 200 ₽',
    monthly: '150 ₽/мес. при рассрочке на 24 мес.',
    headerBg: '#FFB64F',
    icon: '/icon-beginner.png',
    features: ['Безлимитная история запросов', 'Безопасная сделка', 'Поддержка 24/7'],
    btnLabel: 'Перейти в личный кабинет',
    btnStyle: 'gray' as const,
    isCurrent: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    subtitle: 'Для HR и фрилансеров',
    price: '1 299 ₽',
    oldPrice: '2 600 ₽',
    monthly: '279 ₽/мес. при рассрочке на 24 мес.',
    headerBg: '#7CE3E1',
    icon: '/icon-pro.png',
    features: ['Все пункты тарифа Beginner', 'Экспорт истории', 'Рекомендации по приоритетам'],
    btnLabel: 'Подробнее',
    btnStyle: 'blue' as const,
    isCurrent: false,
  },
  {
    id: 'business',
    name: 'Business',
    subtitle: 'Для корпоративных клиентов',
    price: '2 379 ₽',
    oldPrice: '3 700 ₽',
    monthly: null,
    headerBg: '#000000',
    icon: '/icon-business.png',
    features: ['Все пункты тарифа Pro', 'Безлимитное количество запросов', 'Приоритетная поддержка'],
    btnLabel: 'Подробнее',
    btnStyle: 'blue' as const,
    isCurrent: false,
  },
];

const VISIBLE = 3;

const Home: React.FC = () => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [carouselIndex, setCarouselIndex] = useState(0);
  const maxIndex = WHY_CARDS.length - VISIBLE;

  return (
    <main>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Сервис по поиску<br />
              публикаций<br />
              о компании<br />
              по его ИНН
            </h1>
            <p className={styles.heroSubtitle}>
              Комплексный анализ публикаций, получение данных
              в формате PDF на электронную почту.
            </p>
            {isLoggedIn ? (
              <button className={styles.heroBtn} onClick={() => navigate('/search')}>
                Запросить данные
              </button>
            ) : (
              <Link to="/login" className={styles.heroBtn}>
                Запросить данные
              </Link>
            )}
          </div>
          <div className={styles.heroImage}>
            <img src="/hero-illustration.png" alt="" className={styles.heroImg} />
          </div>
        </div>
      </section>

      {/* ── ПОЧЕМУ ИМЕННО МЫ ── */}
      <section className={styles.whySection}>
        <div className={styles.whyInner}>
          <h2 className={styles.sectionTitle}>Почему именно мы</h2>

          <div className={styles.carouselRow}>
            <button
              className={styles.arrowBtn}
              onClick={() => setCarouselIndex((i) => Math.max(0, i - 1))}
              disabled={carouselIndex === 0}
              aria-label="Назад"
            >‹</button>

            <div className={styles.carouselTrack}>
              {WHY_CARDS.slice(carouselIndex, carouselIndex + VISIBLE).map((card, i) => (
                <div key={carouselIndex + i} className={styles.whyCard}>
                  <div className={styles.whyIcon}>
                    {card.iconSrc
                      ? <img src={card.iconSrc} alt="" className={styles.whyIconImg} />
                      : card.Icon ? <card.Icon /> : null}
                  </div>
                  <p className={styles.whyCardText}>{card.title}</p>
                </div>
              ))}
            </div>

            <button
              className={styles.arrowBtn}
              onClick={() => setCarouselIndex((i) => Math.min(maxIndex, i + 1))}
              disabled={carouselIndex >= maxIndex}
              aria-label="Вперёд"
            >›</button>
          </div>

          {/* Why illustration */}
          <div className={styles.whyIllustration}>
            <img src="/why-illustration.png" alt="" className={styles.whyIllustrationImg} />
          </div>
        </div>
      </section>

      {/* ── НАШИ ТАРИФЫ ── */}
      <section className={styles.ratesSection} id="rates">
        <div className={styles.ratesInner}>
          <h2 className={styles.ratesSectionTitle}>Наши тарифы</h2>
          <div className={styles.ratesGrid}>
            {RATES.map((rate) => (
              <div key={rate.id} className={`${styles.rateCard} ${rate.isCurrent ? styles.rateCardCurrent : ''}`}>
                {/* Colored header */}
                <div className={styles.rateHeader} style={{ background: rate.headerBg }}>
                  <div>
                    <div className={styles.rateName} style={{ color: rate.id === 'business' ? '#fff' : '#1B1B1B' }}>
                      {rate.name}
                    </div>
                    <div className={styles.rateSubtitle} style={{ color: rate.id === 'business' ? 'rgba(255,255,255,0.75)' : '#333' }}>
                      {rate.subtitle}
                    </div>
                  </div>
                  <img src={rate.icon} alt="" className={styles.rateIcon} />
                </div>

                {/* White body */}
                <div className={styles.rateBody}>
                  {rate.isCurrent && (
                    <div className={styles.currentBadge}>Текущий тариф</div>
                  )}
                  <div className={styles.ratePriceRow}>
                    <span className={styles.ratePrice}>{rate.price}</span>
                    <span className={styles.rateOldPrice}>{rate.oldPrice}</span>
                  </div>
                  {rate.monthly && (
                    <p className={styles.rateMonthly}>или {rate.monthly}</p>
                  )}

                  <p className={styles.rateFeaturesTitle}>В тариф входит:</p>
                  <ul className={styles.rateFeatures}>
                    {rate.features.map((f) => (
                      <li key={f} className={styles.featureItem}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                          <path d="M3 8.5L6.5 12L13 5" stroke="#029491" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`${styles.rateBtn} ${rate.btnStyle === 'gray' ? styles.rateBtnGray : styles.rateBtnBlue}`}
                    onClick={() => navigate(isLoggedIn ? '/search' : '/login')}
                  >
                    {rate.btnLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
