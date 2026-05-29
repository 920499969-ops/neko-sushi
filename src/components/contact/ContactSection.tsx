import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import SectionTitle from '../ui/SectionTitle';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const { t } = useTranslation();

  return (
    <section className={styles.section}>
      <SectionTitle
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
/>
      <div className={styles.grid}>
        <div className={styles.info}>
          <div className={styles.block}>
            <h4>{t('restaurant.name')}</h4>
            <p>{t('restaurant.address')}</p>
            <p className={styles.note}>{t('restaurant.nearestStation')}</p>
          </div>
          <div className={styles.block}>
            <h4>{t('hours.title')}</h4>
            <p>{t('hours.weekday')}: 11:30–14:00 / 17:30–22:00</p>
            <p>{t('hours.weekend')}: 11:00–14:30 / 17:00–22:30</p>
            <p className={styles.closed}>{t('hours.closed')}</p>
          </div>
          <div className={styles.block}>
            <p>{t('restaurant.phone')}: +86 21-5432-1098</p>
            <p>{t('restaurant.email')}: hello@nekosushi.sh</p>
          </div>
          <Link to="/reserve" className={styles.reserveBtn}>
            🍣 预约座位
          </Link>
        </div>
        <div className={styles.map}>
          <div className={styles.mapPlaceholder}>
            <svg viewBox="0 0 300 280" className={styles.mapSvg}>
              <rect width="300" height="280" fill="var(--color-washi)" rx="12" />
              <circle cx="180" cy="140" r="4" fill="var(--color-akamai-red)" />
              <circle cx="180" cy="140" r="16" fill="var(--color-akamai-red)" opacity="0.15" />
              <text x="180" y="130" textAnchor="middle" fill="var(--color-akamai-red)" fontSize="11" fontWeight="600">猫寿司</text>
              <line x1="80" y1="60" x2="220" y2="60" stroke="var(--color-cypress)" strokeWidth="0.5" opacity="0.3" />
              <line x1="80" y1="100" x2="220" y2="100" stroke="var(--color-cypress)" strokeWidth="0.5" opacity="0.3" />
              <line x1="80" y1="180" x2="220" y2="180" stroke="var(--color-cypress)" strokeWidth="0.5" opacity="0.3" />
              <line x1="80" y1="220" x2="220" y2="220" stroke="var(--color-cypress)" strokeWidth="0.5" opacity="0.3" />
              <text x="150" y="260" textAnchor="middle" fill="var(--color-warm-gray)" fontSize="9">上海市静安区巨鹿路</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
