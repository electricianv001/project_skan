import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  type SearchParams,
  getHistograms,
  searchDocuments,
  getDocuments,
  type DocumentItem,
  type HistogramData,
} from '../api';
import styles from './Results.module.css';

const PAGE_SIZE = 10;
const HIST_COLS = 7;

interface HistogramRow {
  date: string;
  total: number;
  risks: number;
}

const Results: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params: SearchParams | undefined = (location.state as any)?.params;

  const [histLoading, setHistLoading] = useState(true);
  const [histError, setHistError] = useState('');
  const [histData, setHistData] = useState<HistogramRow[]>([]);
  const [histOffset, setHistOffset] = useState(0);

  const [docIds, setDocIds] = useState<string[]>([]);
  const [docs, setDocs] = useState<DocumentItem[]>([]);
  const [docsLoading, setDocsLoading] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    if (!params) { navigate('/search'); return; }
    loadHistograms();
    loadDocIds();
  }, []);

  const loadHistograms = async () => {
    setHistLoading(true);
    setHistError('');
    try {
      const res = await getHistograms(params!);
      const totalArr = res.data.find((d) => d.histogramType === 'totalDocuments')?.data || [];
      const riskArr  = res.data.find((d) => d.histogramType === 'riskFactors')?.data || [];

      const map = new Map<string, HistogramRow>();
      totalArr.forEach((d: HistogramData) => map.set(d.date, { date: d.date, total: d.value, risks: 0 }));
      riskArr.forEach((d: HistogramData) => {
        const row = map.get(d.date);
        if (row) row.risks = d.value;
        else map.set(d.date, { date: d.date, total: 0, risks: d.value });
      });

      const sorted = Array.from(map.values()).sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      setHistData(sorted);
    } catch {
      setHistError('Не удалось загрузить сводку. Попробуйте ещё раз.');
    } finally {
      setHistLoading(false);
    }
  };

  const loadDocIds = async () => {
    try {
      const res = await searchDocuments(params!);
      const ids = res.items.map((item) => item.encodedId);
      setDocIds(ids);
      if (ids.length > 0) loadMoreDocs(ids, 0);
    } catch { /* silently fail */ }
  };

  const loadMoreDocs = async (ids: string[], offset: number) => {
    const batch = ids.slice(offset, offset + PAGE_SIZE);
    if (!batch.length) return;
    setDocsLoading(true);
    try {
      const res = await getDocuments(batch);
      const valid = res.items.filter((i) => i.ok).map((i) => i.ok!);
      setDocs((prev) => [...prev, ...valid]);
      setLoadedCount(offset + batch.length);
    } finally {
      setDocsLoading(false);
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

  const visibleCols = histData.slice(histOffset, histOffset + HIST_COLS);
  const canPrev = histOffset > 0;
  const canNext = histOffset + HIST_COLS < histData.length;

  if (!params) return null;

  return (
    <main className={styles.page}>
      <div className={styles.pageInner}>
        {/* ── SUMMARY ── */}
        <section className={styles.summarySection}>
          <h1 className={styles.summaryTitle}>Общая сводка</h1>
          {docIds.length > 0 && (
            <p className={styles.foundCount}>Найдено {docIds.length} вариантов</p>
          )}

          {histLoading ? (
            <div className={styles.loader}>
              <div className={styles.spinner} />
              <p>Загружаем сводку...</p>
            </div>
          ) : histError ? (
            <p className={styles.error}>{histError}</p>
          ) : histData.length === 0 ? (
            <p className={styles.empty}>Нет данных за указанный период</p>
          ) : (
            <div className={styles.histCarousel}>
              <button
                className={styles.histBtn}
                onClick={() => setHistOffset((o) => Math.max(0, o - 1))}
                disabled={!canPrev}
                aria-label="Назад"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <div className={styles.histTable}>
                {/* Header row: Период + dates */}
                <div className={styles.histRow}>
                  <div className={`${styles.histCell} ${styles.histLabelCell}`}>Период</div>
                  {visibleCols.map((row) => (
                    <div key={row.date} className={`${styles.histCell} ${styles.histDateCell}`}>
                      {formatDate(row.date)}
                    </div>
                  ))}
                </div>
                {/* Всего row */}
                <div className={`${styles.histRow} ${styles.histRowTeal}`}>
                  <div className={`${styles.histCell} ${styles.histLabelCell}`}>Всего</div>
                  {visibleCols.map((row) => (
                    <div key={row.date} className={styles.histCell}>
                      {row.total}
                    </div>
                  ))}
                </div>
                {/* Риски row */}
                <div className={`${styles.histRow} ${styles.histRowRisk}`}>
                  <div className={`${styles.histCell} ${styles.histLabelCell}`}>Риски</div>
                  {visibleCols.map((row) => (
                    <div key={row.date} className={styles.histCell}>
                      {row.risks}
                    </div>
                  ))}
                </div>
              </div>

              <button
                className={styles.histBtn}
                onClick={() => setHistOffset((o) => Math.min(histData.length - HIST_COLS, o + 1))}
                disabled={!canNext}
                aria-label="Вперёд"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          )}
        </section>

        {/* ── PUBLICATIONS ── */}
        <section className={styles.docsSection}>
          <h2 className={styles.docsTitle}>Публикации</h2>

          {docs.length === 0 && !docsLoading ? (
            <p className={styles.empty}>Публикации не найдены</p>
          ) : (
            <div className={styles.docsList}>
              {docs.map((doc) => (
                <article key={doc.id} className={styles.docCard}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardDate}>{formatDate(doc.issueDate)}</span>
                    <a href={doc.url} target="_blank" rel="noopener noreferrer" className={styles.cardSource}>
                      {doc.source?.name || 'Источник'}
                    </a>
                  </div>

                  <h3 className={styles.cardTitle}>
                    <a href={doc.url} target="_blank" rel="noopener noreferrer">
                      {doc.title?.text || doc.title?.markup || ''}
                    </a>
                  </h3>

                  {(doc.attributes?.isTechNews || doc.attributes?.isAnnouncement || doc.attributes?.isDigest) && (
                    <div className={styles.cardTags}>
                      {doc.attributes.isTechNews && (
                        <span className={`${styles.tag} ${styles.tagTech}`}>Технические новости</span>
                      )}
                      {doc.attributes.isAnnouncement && (
                        <span className={`${styles.tag} ${styles.tagAnnounce}`}>Анонсы и мероприятия</span>
                      )}
                      {doc.attributes.isDigest && (
                        <span className={`${styles.tag} ${styles.tagDigest}`}>Сводки новостей</span>
                      )}
                    </div>
                  )}

                  <div
                    className={styles.cardContent}
                    dangerouslySetInnerHTML={{ __html: doc.content?.markup || '' }}
                  />

                  <div className={styles.cardFooter}>
                    <a href={doc.url} target="_blank" rel="noopener noreferrer" className={styles.readBtn}>
                      Читать в источнике
                    </a>
                    <span className={styles.wordCount}>
                      {doc.attributes?.wordCount ?? 0} слов
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {docsLoading && (
            <div className={styles.loader}>
              <div className={styles.spinner} />
              <p>Загружаем публикации...</p>
            </div>
          )}

          {!docsLoading && loadedCount < docIds.length && (
            <button className={styles.showMoreBtn} onClick={() => loadMoreDocs(docIds, loadedCount)}>
              Показать больше
            </button>
          )}

          {!docsLoading && loadedCount > 0 && loadedCount >= docIds.length && (
            <p className={styles.allLoaded}>Все публикации загружены ({docIds.length})</p>
          )}
        </section>
      </div>
    </main>
  );
};

export default Results;
