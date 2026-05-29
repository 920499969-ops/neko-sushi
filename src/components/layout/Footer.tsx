import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CatIcon from '../interactive/CatIcon';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <h3 className={styles.name}>{t('restaurant.name')}</h3>
          <p className={styles.tagline}>{t('restaurant.tagline')}</p>
        </div>

        <div className={styles.info}>
          <div className={styles.block}>
            <h4 className={styles.label}>{t('hours.title')}</h4>
            <p>{t('hours.weekday')}: 11:30–14:00 / 17:30–22:00</p>
            <p>{t('hours.weekend')}: 11:00–14:30 / 17:00–22:30</p>
            <p className={styles.closed}>{t('hours.closed')}</p>
          </div>
          <div className={styles.block}>
            <h4 className={styles.label}>{t('contact.title')}</h4>
            <p>{t('restaurant.address')}</p>
            <p className={styles.station}>{t('restaurant.nearestStation')}</p>
            <p className={styles.contact}>{t('restaurant.phone')}: +86 21-5432-1098</p>
          </div>
        </div>

        <div className={styles.mascot}>
          <CatIcon variant="full" size="lg" interactive />
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.pawTrail}>
          {[...Array(5)].map((_, i) => (
            <span key={i} className={styles.pawPrint} style={{ animationDelay: `${i * 0.15}s` }}>🐾</span>
          ))}
        </div>
        <p className={styles.copy}>{t('footer.copyright')}</p>
        <p className={styles.made}>{t('footer.madeWith')}</p>
        <Link to="/staff" className={styles.staffLink}>🔑 工作人员</Link>
      </div>
    </footer>
  );
}
