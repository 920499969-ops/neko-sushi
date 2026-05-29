import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import CatIcon from '../interactive/CatIcon';
import styles from './AboutSection.module.css';

export default function AboutSection() {
  const { t } = useTranslation();

  return (
    <section className={styles.section}>
      <SectionTitle
        title={t('about.title')}
        subtitle={t('about.subtitle')}
/>
      <div className={styles.content}>
        <motion.div
          className={styles.photo}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.photoFrame}>
            <svg viewBox="0 0 160 200" className={styles.photoPlaceholder}>
              <rect width="160" height="200" fill="var(--color-washi)" rx="8" />
              <circle cx="80" cy="75" r="32" fill="var(--color-cypress)" opacity="0.5" />
              <ellipse cx="80" cy="140" rx="35" ry="25" fill="var(--color-cypress)" opacity="0.4" />
              <text x="80" y="175" textAnchor="middle" fill="var(--color-warm-gray)" fontSize="10" fontFamily="var(--font-display)">田中 誠</text>
            </svg>
          </div>
          <div className={styles.photoCats}>
            <CatIcon variant="full" size="md" interactive />
          </div>
        </motion.div>
        <motion.div
          className={styles.story}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className={styles.ownerName}>田中 誠 <span className={styles.ownerTitle}>— 店主</span></h3>
          <p className={styles.storyText}>{t('restaurant.story')}</p>
          <div className={styles.cats}>
            <span className={styles.catLabel}>看板猫：大福 (Daifuku)</span>
            <CatIcon variant="face" size="md" interactive />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
