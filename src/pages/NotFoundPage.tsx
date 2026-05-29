import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import CatIcon from '../components/interactive/CatIcon';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <div className={styles.page}>
      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <CatIcon variant="full" size="lg" interactive />
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>{t('notFound.title')}</h2>
        <p className={styles.message}>{t('notFound.message')}</p>
        <Link to="/" className={styles.homeBtn}>
          {t('notFound.backHome')}
        </Link>
      </motion.div>
    </div>
  );
}
