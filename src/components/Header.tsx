import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const { isLoggedIn, logout, accountInfo, accountLoading } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          {/* Logo */}
          <Link to="/" className={styles.logo}>
            <img src="/logo.png" alt="СКАН" className={styles.logoImg} />
          </Link>

          {/* Desktop nav */}
          <nav className={styles.nav}>
            <NavLink to="/" end className={({ isActive }) => `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ''}`}>
              Главная
            </NavLink>
            <a href="#rates" className={styles.navLink}>Тарифы</a>
            <a href="#" className={styles.navLink}>FAQ</a>
          </nav>

          {/* Auth panel */}
          <div className={styles.authPanel}>
            {isLoggedIn ? (
              <>
                <div className={styles.accountInfo}>
                  {accountLoading ? (
                    <div className={styles.limitsLoader}>
                      <span className={styles.dot} /><span className={styles.dot} /><span className={styles.dot} />
                    </div>
                  ) : accountInfo ? (
                    <div className={styles.limits}>
                      <div className={styles.limitRow}>
                        <span className={styles.limitLabel}>Использовано компаний</span>
                        <span className={styles.limitValue}>{accountInfo.eventFiltersInfo.usedCompanyCount}</span>
                      </div>
                      <div className={styles.limitRow}>
                        <span className={styles.limitLabel}>Лимит по компаниям</span>
                        <span className={styles.limitValueGreen}>{accountInfo.eventFiltersInfo.companyLimit}</span>
                      </div>
                    </div>
                  ) : null}
                </div>
                <div className={styles.userBlock}>
                  <div className={styles.userInfo}>
                    <span className={styles.userName}>Алексей А.</span>
                    <button className={styles.logoutBtn} onClick={handleLogout}>Выйти</button>
                  </div>
                  <img src="/avatar.png" alt="avatar" className={styles.avatarImg} />
                </div>
              </>
            ) : (
              <>
                <a href="#" className={styles.registerLink}>Зарегистрироваться</a>
                <Link to="/login" className={styles.loginBtn}>Войти</Link>
              </>
            )}
          </div>

          <button className={styles.hamburger} onClick={() => setMenuOpen(true)} aria-label="Меню">
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className={styles.mobileOverlay}>
          <div className={styles.mobileHeader}>
            <img src="/logo.png" alt="СКАН" className={styles.mobileLogoImg} />
            <button className={styles.mobileCloseBtn} onClick={() => setMenuOpen(false)}>✕</button>
          </div>
          <nav className={styles.mobileNav}>
            <NavLink to="/" end className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Главная</NavLink>
            <a href="#rates" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Тарифы</a>
            <a href="#" className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>FAQ</a>
            {isLoggedIn ? (
              <button className={styles.mobileLoginBtn} onClick={handleLogout}>Выйти</button>
            ) : (
              <>
                <a href="#" className={styles.mobileRegisterLink}>Зарегистрироваться</a>
                <Link to="/login" className={styles.mobileLoginBtn} onClick={() => setMenuOpen(false)}>Войти</Link>
              </>
            )}
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
