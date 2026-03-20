import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type SearchParams } from '../api';
import styles from './Search.module.css';

function validateInn(inn: string): string {
  if (!inn) return '';
  if (!/^\d+$/.test(inn)) return 'Введите корректные данные';
  if (inn.length !== 10 && inn.length !== 12) return 'ИНН должен содержать 10 или 12 цифр';
  const checksum = (digits: number[], coeffs: number[]) =>
    coeffs.reduce((sum, c, i) => sum + c * digits[i], 0) % 11 % 10;
  const d = inn.split('').map(Number);
  if (inn.length === 10) {
    if (checksum(d, [2,4,10,3,5,9,4,6,8]) !== d[9]) return 'Введите корректные данные';
  } else {
    if (checksum(d, [7,2,4,10,3,5,9,4,6,8]) !== d[10] || checksum(d, [3,7,2,4,10,3,5,9,4,6,8]) !== d[11])
      return 'Введите корректные данные';
  }
  return '';
}

const Search: React.FC = () => {
  const navigate = useNavigate();
  const [inn, setInn] = useState('');
  const [tonality, setTonality] = useState('any');
  const [limit, setLimit] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [onlyMainRole, setOnlyMainRole] = useState(false);
  const [withInfluenceIndex, setWithInfluenceIndex] = useState(false);
  const [withMarkup, setWithMarkup] = useState(false);
  const [onlyWithRiskFactors, setOnlyWithRiskFactors] = useState(false);
  const [includeTechNews, setIncludeTechNews] = useState(false);
  const [includeAnnouncements, setIncludeAnnouncements] = useState(false);
  const [includeDigests, setIncludeDigests] = useState(false);

  const innError = inn ? validateInn(inn) : '';
  const today = new Date().toISOString().split('T')[0];

  let dateError = '';
  if (startDate && endDate && startDate > endDate) dateError = 'Введите корректные данные';
  else if (startDate && startDate > today) dateError = 'Введите корректные данные';
  else if (endDate && endDate > today) dateError = 'Введите корректные данные';

  const limitNum = parseInt(limit, 10);
  const limitError = limit && (isNaN(limitNum) || limitNum < 1 || limitNum > 1000) ? 'Обязательное поле' : '';

  const canSubmit = inn && !innError && limit && !limitError && startDate && endDate && !dateError;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const params: SearchParams = {
      inn, tonality, limit: limitNum,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
      onlyMainRole, withInfluenceIndex, withMarkup,
      onlyWithRiskFactors, includeTechNews, includeAnnouncements, includeDigests,
    };
    navigate('/results', { state: { params } });
  };

  const checkboxes = [
    { id: 'maxFullness', label: 'Признак максимальной полноты', value: withInfluenceIndex, setter: setWithInfluenceIndex },
    { id: 'inBusiness',  label: 'Упоминания в бизнес-контексте', value: withMarkup, setter: setWithMarkup },
    { id: 'mainRole',    label: 'Главная роль в публикации', value: onlyMainRole, setter: setOnlyMainRole },
    { id: 'riskOnly',    label: 'Публикации только с риск-факторами', value: onlyWithRiskFactors, setter: setOnlyWithRiskFactors },
    { id: 'techNews',    label: 'Включать технические новости рынков', value: includeTechNews, setter: setIncludeTechNews },
    { id: 'announce',    label: 'Включать анонсы и календари', value: includeAnnouncements, setter: setIncludeAnnouncements },
    { id: 'digests',     label: 'Включать сводки новостей', value: includeDigests, setter: setIncludeDigests },
  ];

  return (
    <main className={styles.page}>
      <div className={styles.pageInner}>
        <div className={styles.pageLeft}>
          <h1 className={styles.title}>Найдите необходимые<br />данные в пару кликов.</h1>
          <p className={styles.subtitle}>Задайте параметры поиска.<br />Чем больше заполните, тем точнее поиск</p>

          <form className={styles.card} onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              {/* LEFT COLUMN */}
              <div className={styles.formLeft}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="inn">
                    ИНН компании <span className={styles.required}>*</span>
                  </label>
                  <input
                    id="inn"
                    className={`${styles.input} ${innError ? styles.inputError : ''}`}
                    type="text"
                    value={inn}
                    onChange={(e) => setInn(e.target.value.replace(/\D/g, ''))}
                    placeholder="10 254 000 00"
                    maxLength={12}
                  />
                  {innError && <p className={styles.errorMsg}>{innError}</p>}
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="tonality">Тональность</label>
                  <select id="tonality" className={styles.select} value={tonality} onChange={(e) => setTonality(e.target.value)}>
                    <option value="any">Любая</option>
                    <option value="positive">Позитивная</option>
                    <option value="negative">Негативная</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="limit">
                    Количество документов в выдаче <span className={styles.required}>*</span>
                  </label>
                  <input
                    id="limit"
                    className={`${styles.input} ${limitError ? styles.inputError : ''}`}
                    type="number"
                    value={limit}
                    onChange={(e) => setLimit(e.target.value)}
                    placeholder="От 1 до 1000"
                    min={1} max={1000}
                  />
                  {limitError && <p className={styles.errorMsg}>{limitError}</p>}
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>
                    Диапазон поиска <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.dateRow}>
                    <div className={styles.inputWrap}>
                      <input
                        className={`${styles.input} ${dateError ? styles.inputError : ''}`}
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        max={today}
                        aria-label="Дата начала"
                      />
                    </div>
                    <div className={styles.inputWrap}>
                      <input
                        className={`${styles.input} ${dateError ? styles.inputError : ''}`}
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        max={today}
                        aria-label="Дата конца"
                      />
                    </div>
                  </div>
                  {dateError && <p className={styles.errorMsg}>{dateError}</p>}
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className={styles.formRight}>
                {checkboxes.map(({ id, label, value, setter }) => (
                  <label key={id} className={styles.checkboxRow} htmlFor={id}>
                    <input
                      id={id}
                      type="checkbox"
                      className={styles.checkbox}
                      checked={value}
                      onChange={(e) => setter(e.target.checked)}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.formBottom}>
              <div />
              <div className={styles.formBottomRight}>
                <button type="submit" className={styles.submitBtn} disabled={!canSubmit}>
                  Поиск
                </button>
                <p className={styles.required_note}>* Обязательные к заполнению поля</p>
              </div>
            </div>
          </form>
        </div>

        <div className={styles.pageRight}>
          <div className={styles.floatingImages}>
            <img src="/search-document.png" alt="" className={styles.floatDoc} />
            <img src="/search-folders.png" alt="" className={styles.floatFolders} />
          </div>
          <img src="/search-illustration.png" alt="" className={styles.mainIllustration} />
        </div>
      </div>
    </main>
  );
};

export default Search;
