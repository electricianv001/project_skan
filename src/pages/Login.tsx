import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as apiLogin } from '../api';
import { useAuth } from '../context/AuthContext';
import styles from './Login.module.css';

const LockIcon = () => (
  <svg width="52" height="64" viewBox="0 0 52 64" fill="none">
    <rect x="4" y="28" width="44" height="34" rx="4" fill="#B0B0B0" opacity="0.3" stroke="#9CA3AF" strokeWidth="2"/>
    <path d="M14 28V20C14 13.37 19.37 8 26 8C32.63 8 38 13.37 38 20V28" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="26" cy="44" r="4" fill="#9CA3AF"/>
    <line x1="26" y1="48" x2="26" y2="54" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

const Login: React.FC = () => {
  const [loginVal, setLoginVal] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const isDisabled = !loginVal.trim() || !password.trim() || loading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDisabled) return;
    setLoading(true);
    setLoginError('');
    setPasswordError('');
    try {
      // TODO: remove test credentials before production
      if (loginVal === 'test' && password === 'test') {
        const fakeExpire = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
        login('test-token', fakeExpire);
        navigate('/');
        return;
      }
      // END test credentials
      const data = await apiLogin(loginVal, password);
      login(data.accessToken, data.expire);
      navigate('/');
    } catch (err: any) {
      const msg: string = err?.response?.data?.message || '';
      if (msg.toLowerCase().includes('логин') || msg.toLowerCase().includes('login') || msg.toLowerCase().includes('user')) {
        setLoginError('Введите корректные данные');
      } else {
        setPasswordError('Неправильный пароль');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      {/* LEFT – text + illustration */}
      <div className={styles.leftSide}>
        <h1 className={styles.leftTitle}>
          Для оформления подписки на тариф, необходимо авторизоваться.
        </h1>
        <div className={styles.illustration}>
          <img src="/login-illustration.png" alt="" className={styles.illustrationImg} />
        </div>
      </div>

      {/* RIGHT – form card */}
      <div className={styles.rightSide}>
        <div className={styles.lockWrap}>
          <LockIcon />
        </div>
        <div className={styles.card}>
          <div className={styles.tabs}>
            <button className={`${styles.tab} ${styles.tabActive}`}>Войти</button>
            <button className={styles.tab}>Зарегистрироваться</button>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="login">
                Логин или номер телефона:
              </label>
              <input
                id="login"
                className={`${styles.input} ${loginError ? styles.inputError : ''}`}
                type="text"
                value={loginVal}
                onChange={(e) => { setLoginVal(e.target.value); setLoginError(''); }}
                autoComplete="username"
              />
              {loginError && <p className={styles.fieldError}>{loginError}</p>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Пароль:
              </label>
              <input
                id="password"
                className={`${styles.input} ${passwordError ? styles.inputError : ''}`}
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                autoComplete="current-password"
              />
              {passwordError && <p className={styles.fieldError}>{passwordError}</p>}
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isDisabled}>
              {loading ? 'Входим…' : 'Войти'}
            </button>
          </form>

          <a href="#" className={styles.forgotLink}>Восстановить пароль</a>

          <p className={styles.socialLabel}>Войти через:</p>
          <div className={styles.socialBtns}>
            <button className={styles.socialBtn}>
              <img src="/icon-google.png" alt="Google" className={styles.socialIcon} />
            </button>
            <button className={styles.socialBtn}>
              <img src="/icon-facebook.png" alt="facebook" className={`${styles.socialIcon} ${styles.socialIconSm}`} />
            </button>
            <button className={styles.socialBtn}>
              <img src="/icon-yandex.png" alt="Яндекс" className={styles.socialIcon} />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
