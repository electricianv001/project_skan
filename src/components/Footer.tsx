import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer: React.FC = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.brand}>
        <Link to="/" className={styles.logo}>
          <img src="/logo-white.png" alt="СКАН" className={styles.logoImg} />
        </Link>
      </div>

      <div className={styles.contacts}>
        <p>г. Москва, Цветной б-р, 40</p>
        <a href="tel:+74957712111" className={styles.contactLink}>+7 495 771 21 11</a>
        <a href="mailto:info@skan.ru" className={styles.contactLink}>info@skan.ru</a>
      </div>
    </div>

    <div className={styles.bottom}>
      <p>Copyright. 2022</p>
    </div>
  </footer>
);

export default Footer;
